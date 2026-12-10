// ================= MAPS & MOBS =================
// GDD balance (F1/F2): normal mobs hit softer early, HP growth eases after Lv 45 where shop weapons stop
const BAL={xk:.3,cbStep:.005,cbMax:40,ak0:.48,ak1:.22,akL:50,hg:.0055,gap:.04,gapMax:.6,lowE:.05,lowMin:.2};
const mobAK=lv=>BAL.ak0+BAL.ak1*Math.min(1,lv/BAL.akL),mobHG=lv=>1-BAL.hg*Math.max(0,lv-45);
function newMob_core(id){const d=MB[id],lv=d.lv,bm=d.boss||d.mini,hp=Math.round((20+2*lv**1.75)*d.hpM*(bm?1:.75*mobHG(lv)));
 const m={d,lv,hp:d.boss?hp*1.6|0:hp,mhp:d.boss?hp*1.6|0:hp,atk:Math.round((5+lv*2+lv**1.6*.25)*d.atkM*(bm?1:mobAK(lv))),def:Math.round(lv*.5*d.defM),mdef:Math.round(lv*.4*(d.ghost?2:1)),flee:Math.round(lv*1.1+(d.flee||0)),hit:Math.round(lv*1.5+15),
  exp:Math.round((1.2*lv**1.9+2)*(d.boss?d.hpM*1.2:Math.max(1,d.hpM))),r:13*d.sz,ph:Math.random()*6,cd:1,sk:5,wt:R(0,3),fx:1,agg:0,hf:0};
 if(!d.boss&&!d.mini&&!d.n2&&Math.random()<.012){m.elite=1;m.hp=m.mhp=m.mhp*4;m.exp*=5}placeMob(m);return m}
// RO-style fields: 4 main monster types per map, each living in packs in its own band (weaker near the entrance), plus one rotating rare pack
function mapTypes(M){const all=(M.mobs||[]).map(x=>x[0]).filter(id=>MB[id]&&!MB[id].boss&&!MB[id].mini),base=all.filter(id=>id[0]!=='x'),ext=all.filter(id=>id[0]==='x');
 const main=base.slice(0,4);while(main.length<4&&ext.length){const T=main.length?MB[main[main.length-1]].lv:MB[ext[0]].lv;ext.sort((a,b)=>Math.abs(MB[a].lv-T)-Math.abs(MB[b].lv-T));main.push(ext.shift())}
 main.sort((a,b)=>MB[a].lv-MB[b].lv);return{main,rare:all.filter(id=>!main.includes(id))}}
function packSpot(M,x0,x1){for(let i=0;i<40;i++){const x=R(x0,x1),y=R(90,M.sz-90);if(!blocked(x,y)&&M.portals.every(p=>Math.hypot(x-p.x,y-p.y)>220)&&Math.hypot(x-P.x,y-P.y)>260)return{x,y}}return{x:R(x0,x1),y:R(90,M.sz-90)}}
function spawnPacks(M){const{main,rare}=mapTypes(M),k=main.length,W=M.sz-160;
 main.forEach((id,j)=>{const x0=80+W*j/k-W*.08,x1=80+W*(j+1)/k+W*.08,n=Math.round(40/Math.max(k,1)*(j<2?1.1:.9)),packs=Math.max(2,Math.round(n/4));
  for(let p=0;p<packs;p++){const c=packSpot(M,Math.max(60,x0),Math.min(M.sz-60,x1)),sz=Math.round(n/packs)+RI(-1,1);for(let q=0;q<sz;q++)addPackMob(id,c,M)}});
 if(rare.length){const id=rare[RI(0,rare.length-1)],c=packSpot(M,200,M.sz-200);for(let q=0;q<3;q++)addPackMob(id,c,M)}
 (M.mobs||[]).forEach(([id,n])=>{if(MB[id]&&MB[id].mini)for(let q=0;q<n;q++)RT.mobs.push(newMob(id))})}
function addPackMob(id,c,M){const m=newMob(id);m.pk=c;for(let i=0;i<12;i++){const a=R(0,6.28),r=R(0,80);m.x=cl(c.x+Math.cos(a)*r,30,M.sz-30);m.y=cl(c.y+Math.sin(a)*r*.7,30,M.sz-30);if(!blocked(m.x,m.y))break}m.hx=m.x;m.hy=m.y;m.wt=R(.5,3);RT.mobs.push(m)}
function placeMob(m){if(m.pk){const M=MAPS[P.map];for(let i=0;i<20;i++){const a=R(0,6.28),r=R(0,90);m.x=cl(m.pk.x+Math.cos(a)*r,30,M.sz-30);m.y=cl(m.pk.y+Math.sin(a)*r*.7,30,M.sz-30);if(!blocked(m.x,m.y)&&Math.hypot(m.x-P.x,m.y-P.y)>160)break}m.tx=null;m.hx=m.x;m.hy=m.y;return}const M=MAPS[P.map];for(let i=0;i<25;i++){m.x=R(60,M.sz-60);m.y=R(60,M.sz-60);if(Math.hypot(m.x-P.x,m.y-P.y)>280&&M.portals.every(p=>Math.hypot(m.x-p.x,m.y-p.y)>150)&&!blocked(m.x,m.y))break}m.tx=null;m.hx=m.x;m.hy=m.y}
function genDeco(i){const M=MAPS[i],r=rng(i*99+7),a=[];RT.solid=[];
 if(M.town){[[180,230,'#9a4a34',110],[400,210,'#3e6496',130],[620,210,'#4e7a3e',130],[840,230,'#7a4a7a',110],[200,900,'#9a7a3e',130],[800,900,'#3e7a8a',130]].forEach(([x,y,c,w])=>{a.push({k:'house',x,y,c,w,s:1});RT.solid.push([x-w/2,y-44,x+w/2,y]);a.push({k:r()<.5?'barrel':'crate',x:x+w/2+14,y:y-2,s:1},{k:'barrel',x:x+w/2+30,y:y+6,s:1},{k:'sack',x:x-w/2-12,y:y,s:1})});
  a.push({k:'fountain',x:500,y:520,s:1});RT.solid.push([445,500,555,545]);a.push({k:'well',x:900,y:420,s:1});RT.solid.push([882,400,918,422]);
  [[478,250],[510,250],[542,250],[700,262],[732,262],[262,272],[294,272]].forEach(([x,y])=>a.push({k:'fence',x,y,s:1}));
  [[440,645],[560,645]].forEach(([x,y])=>a.push({k:'bench',x,y,s:1}));
  [[260,450],[740,450],[360,650],[640,650],[280,820],[720,820]].forEach(([x,y])=>a.push({k:'stall',x,y:y-8,s:1}));
  [[400,600],[600,600],[300,760],[700,760],[150,370],[850,370]].forEach(([x,y])=>a.push({k:'torch',x,y,s:1}));
  for(let k=0;k<26;k++){const e=k%4,t=r()*1000;const[x,y]=e===0?[t,20+r()*30]:e===1?[t,975-r()*15]:e===2?[18+r()*30,t]:[965+r()*20,t];if(Math.abs(y-500)<80&&x>900)continue;a.push({k:'tree',x,y,s:1,v:k%3,c:'#3f7a34'})}
  return a}
 const G=RT.gnd,TA=(x,y)=>G?G.T[cl(y/PX|0,0,G.N-1)*G.N+cl(x/PX|0,0,G.N-1)]:0;
 for(let k=0;k<110;k++){const x=r()*M.sz,y=r()*M.sz;if(M.portals.some(p=>Math.hypot(x-p.x,y-p.y)<90))continue;const kd=M.dk[(r()*M.dk.length)|0],t=TA(x,y);if(t>=2||(t===1&&kd!=='tuft'&&kd!=='bone'))continue;a.push({x,y,k:kd,s:.8+r()*.4,v:k%3,c:kd==='flower'?['#8a3a4a','#9a8a4a','#a8a090'][k%3]:M.tc})}
 return a}
function enterMap_core(i,x,y){RT.rush=null;if(RT.wev&&RT.wev.k==='boss')RT.wev=null;if(RT.loot.length){RT.loot.forEach(l=>addItem(l.id,l.amt||1));msg('เก็บของที่ตกอยู่ให้แล้ว '+RT.loot.length+' ชิ้น','#d8f0ff');RT.loot=[]}
 P.map=i;P.x=x;P.y=y;RT.gen++;RT.path=null;RT.pet=null;loadMon(pSpr());{const q=pet();if(q)loadMon(MB[q.id].spr||q.id)}RT.tg=RT.mv=RT.npc=RT.pend=null;RT.q=[];RT.fx=[];RT.tx=[];RT.portT=gt+1;
 const first=!P.vis.includes(i);if(first)P.vis.push(i);const M=MAPS[i];if(first&&LORE[i]){ban(M.n);msg(LORE[i],'#e8d8ff')}RT.gnd=GND(i);RT.deco=genDeco(i);bakeFlat();for(let t=0;t<300&&blocked(P.x,P.y);t++){P.x=cl(P.x+R(-40,40),20,M.sz-20);P.y=cl(P.y+R(-40,40),20,M.sz-20)}RT.bots=genBots(i);RT.bots.forEach(b=>{for(let t=0;t<40&&b.mode!=='vend'&&blocked(b.x,b.y);t++){b.x=R(100,M.sz-100);b.y=R(M.town?430:100,M.sz-100)}});initAmb();
 if(M.mvp&&P.mvp[i]==null)P.mvp[i]=Date.now()+120000;
 [...(M.mobs||[]).map(x=>x[0]),M.mvp,M.night].forEach(k=>k&&loadMon(k));RT.mobs=[];spawnPacks(M);genNodes(M);
 msg('เข้าสู่ '+M.n,'#bfe');save()}
const MINIT=['จ่าฝูง','ผู้คุม','ราชา','เจ้าแห่ง'];
function buildMinis(){MAPS.forEach((M,i)=>{if(M.town||!M.mobs||!M.mobs.length||M.mini)return;const ids=M.mobs.map(x=>x[0]).filter(id=>MB[id]);if(!ids.length)return;const bid=ids.reduce((a,b)=>MB[b].lv>MB[a].lv?b:a),B=MB[bid],id='mini_'+i;
 MB[id]=Object.assign({},B,{id,n:MINIT[i%4]+B.n,mini:1,lv:B.lv+3,hpM:(B.hpM||1)*9,atkM:(B.atkM||1)*1.7,defM:(B.defM||1)*1.5,sz:(B.sz||1)*1.3,ms:1.35,aggro:1,spd:Math.max(40,B.spd||60),spr:B.spr||(MSPR[bid]?bid:undefined),
  drops:[['branch',35],['bbranch',2.5],['ore',30],['ore2',15],[B.lv>40?'wpot':'ypot',60]].concat(B.drops.filter(x=>IT[x[0]]&&IT[x[0]].t==='eq').map(x=>[x[0],Math.min(25,x[1]*20)]))});M.mini=id})}
function summon(mvp){if(MAPS[P.map].town)return false;const all=Object.keys(MB);let pool,r=Math.random()*100;
 if(mvp||r<4)pool=all.filter(id=>MB[id].boss);else if(r<24)pool=all.filter(id=>MB[id].mini&&MB[id].lv<=PL()+20);else pool=all.filter(id=>!MB[id].boss&&!MB[id].mini&&MB[id].lv<=PL()+15&&MB[id].lv>=Math.max(1,PL()-40));
 if(!pool.length)pool=all.filter(id=>!MB[id].boss&&!MB[id].mini);const id=pool[RI(0,pool.length-1)],d=MB[id];loadMon(d.spr||id);loadMon(id);
 const m=newMob(id);for(let t=0;t<30;t++){const a=R(0,6.28),rr2=R(70,120);m.x=P.x+Math.cos(a)*rr2;m.y=P.y+Math.sin(a)*rr2;if(!blocked(m.x,m.y))break}m.agg=(d.boss||d.mini)?0:1;m.sum=1;RT.mobs.push(m);
 fx(m.x,m.y,90,d.boss?'#ff3a2a':d.mini?'#c06aff':'#8a6aff',.9);RT.shk=d.boss?10:4;ban((d.boss?'MVP ':d.mini?'มินิบอส ':'')+d.n+' ถูกปลุกขึ้นมา!');msg('กิ่งไม้ผีปลุก '+d.n+' Lv'+d.lv,d.boss?'#ffb02a':'#d0b0ff');return true}
Object.assign(SK,{
 n_dash:{n:'ก้าวพรวด',j:'novice',m:5,t:'buff',sp:l=>8,dur:l=>15+3*l,bf:l=>({spd:10+3*l}),cd:1,d:'วิ่งเร็วขึ้นชั่วคราว'},
 n_rock:{n:'ขว้างหิน',j:'novice',m:5,t:'dmg',mul:l=>1+.2*l,rng:260,sp:l=>4,cd:.6,d:'ขว้างหินใส่เป้าหมายระยะไกล'},
 sw_taunt:{n:'คำรามท้าทาย',j:'sword',m:10,t:'aoe',self:1,r:120,mul:l=>.8+.2*l,inf:['stun',15],sp:l=>15+l,cd:2,d:'คำรามใส่ศัตรูรอบตัว มีโอกาสมึนงง'},
 sw_parry:{n:'ปัดป้อง',j:'sword',m:10,t:'buff',sp:l=>16,dur:l=>40,bf:l=>({flee:3*l,def:2*l}),cd:1,d:'หลบหลีกและป้องกันดีขึ้น'},
 sw_cleave:{n:'ผ่าเกราะ',j:'sword',m:10,t:'dmg',mul:l=>2+.3*l,sp:l=>14+l,cd:1,d:'ฟันแรงทะลวงเกราะ'},
 mg_bolt:{n:'สายฟ้าน้อย',j:'mage',m:10,t:'dmg',mag:1,el:'wind',hits:l=>1+Math.ceil(l/3),mul:l=>1,rng:320,sp:l=>10+2*l,cd:.8,d:'สายฟ้าฟาดหลายครั้ง (ลม)'},
 mg_frost:{n:'ลมหนาวเยือก',j:'mage',m:10,t:'aoe',mag:1,el:'water',r:100,mul:l=>.7+.15*l,inf:['freeze',15],rng:320,sp:l=>22+2*l,cd:2,d:'ลมเย็นวงกว้าง มีโอกาสแช่แข็ง (น้ำ)'},
 mg_soul:{n:'วิญญาณเพลิง',j:'mage',m:10,t:'pas',b:l=>({matk:4*l}),d:'MATK +4/เลเวล'},
 ar_snipe:{n:'ศรเจาะจุด',j:'archer',m:10,t:'dmg',mul:l=>2.2+.3*l,rng:380,sp:l=>14+l,cd:1.2,d:'ยิงแม่นจากระยะไกลมาก'},
 ar_venom:{n:'ศรพิษ',j:'archer',m:10,t:'dmg',mul:l=>1.3+.15*l,inf:['poison',30],rng:340,sp:l=>12,cd:.8,d:'ยิงศรอาบพิษ'},
 ar_wind:{n:'ลมใต้ปีก',j:'archer',m:10,t:'buff',sp:l=>20,dur:l=>30+3*l,bf:l=>({aspd:10+l,spd:10}),cd:1,d:'ยิงเร็วขึ้นและวิ่งเร็วขึ้น'},
 ac_smite:{n:'ทุบศักดิ์สิทธิ์',j:'acol',m:10,t:'dmg',mag:1,holy:1,el:'holy',mul:l=>1.5+.25*l,rng:140,sp:l=>12+l,cd:.8,d:'ทุบด้วยพลังแสง (แสง)'},
 ac_aura:{n:'ออร่าคุ้มภัย',j:'acol',m:10,t:'buff',sp:l=>24,dur:l=>60,bf:l=>({red:5+l,mdef:10}),cd:1,d:'ลดดาเมจที่ได้รับ'},
 ac_grace:{n:'พระคุณ',j:'acol',m:10,t:'pas',b:l=>({hpr:.5*l,spr:.3*l}),d:'ฟื้น HP และ SP เร็วขึ้น'},
 th_back:{n:'แทงข้างหลัง',j:'thief',m:10,t:'dmg',mul:l=>2.4+.35*l,sp:l=>14+l,cd:1,d:'แทงจุดตายแรงมาก'},
 th_smoke:{n:'ระเบิดควัน',j:'thief',m:10,t:'aoe',self:1,r:110,mul:l=>.6+.1*l,inf:['stun',20],sp:l=>18,cd:3,d:'ปาระเบิดควันรอบตัว มีโอกาสมึนงง'},
 th_greed:{n:'มือไว',j:'thief',m:10,t:'pas',b:l=>({drop:2*l}),d:'อัตราดรอป +2%/เลเวล'},
 me_crash:{n:'เหวี่ยงกระสอบ',j:'merch',m:10,t:'aoe',r:90,mul:l=>1.3+.25*l,sp:l=>14+l,cd:1.2,d:'เหวี่ยงกระสอบของหนักใส่กลุ่มศัตรู'},
 me_vigor:{n:'เหล้าองุ่นพ่อค้า',j:'merch',m:10,t:'heal',sp:l=>12+l,amt:l=>40+25*l,cd:2,d:'ฟื้น HP ตัวเอง'},
 me_luck:{n:'โชคลาภ',j:'merch',m:10,t:'pas',b:l=>({drop:1.5*l,over:l}),d:'ดรอปดีขึ้น · ขายของแพงขึ้น'},
 kn_charge:{n:'พุ่งชาร์จ',j:'knight',m:10,t:'dmg',mul:l=>2.2+.4*l,rng:220,inf:['stun',20],sp:l=>18+l,cd:1.5,d:'พุ่งเข้าใส่ระยะกลาง มีโอกาสมึนงง'},
 kn_holy:{n:'ดาบศักดิ์สิทธิ์',j:'knight',m:10,t:'dmg',el:'holy',mul:l=>2+.35*l,sp:l=>16+l,cd:1,d:'ฟันด้วยพลังแสง (แสง)'},
 kn_guard:{n:'โล่พิทักษ์',j:'knight',m:10,t:'buff',sp:l=>30,dur:l=>30,bf:l=>({shield:.08+.02*l}),cd:8,d:'สร้างโล่ดูดซับดาเมจตาม MaxHP'},
 wz_nova:{n:'โนวาเยือกแข็ง',j:'wizard',m:10,t:'aoe',self:1,mag:1,el:'water',r:140,mul:l=>.9+.15*l,inf:['freeze',20],sp:l=>35+3*l,cd:3,d:'คลื่นน้ำแข็งรอบตัว (น้ำ)'},
 wz_chain:{n:'โซ่สายฟ้า',j:'wizard',m:10,t:'aoe',mag:1,el:'wind',r:90,hits:l=>3,mul:l=>.7+.12*l,rng:340,sp:l=>35+3*l,cd:2,d:'สายฟ้ากระโดดหลายเป้า (ลม)'},
 wz_void:{n:'ประตูมิติมืด',j:'wizard',m:10,t:'aoe',mag:1,el:'shadow',r:120,hits:l=>2,mul:l=>1+.2*l,rng:340,sp:l=>45+4*l,cd:3,d:'ฉีกมิติกลืนศัตรู (มืด)'},
 hu_trap:{n:'กับดักระเบิด',j:'hunter',m:10,t:'aoe',el:'fire',r:100,mul:l=>1.4+.3*l,rng:300,sp:l=>20+l,cd:2,d:'กับดักระเบิดไฟ (ไฟ)'},
 hu_beast:{n:'เสียงเรียกพงไพร',j:'hunter',m:10,t:'buff',sp:l=>30,dur:l=>60,bf:l=>({atkPct:10+l}),cd:1,d:'ATK เพิ่มขึ้นชั่วคราว'},
 hu_multi:{n:'ศรสามดอก',j:'hunter',m:10,t:'dmg',hits:l=>3,mul:l=>.7+.12*l,rng:340,sp:l=>16+l,cd:.8,d:'ยิงศรรัว 3 ดอก'},
 pr_sanct:{n:'วงศักดิ์สิทธิ์',j:'priest',m:10,t:'aoe',self:1,mag:1,holy:1,el:'holy',r:130,mul:l=>1+.2*l,sp:l=>35+3*l,cd:2.5,d:'วงแสงเผาศัตรูรอบตัว (แสง)'},
 pr_resur:{n:'พรคืนชีพ',j:'priest',m:10,t:'heal',cure:1,sp:l=>40+3*l,amt:l=>200+120*l,cd:6,d:'ฟื้น HP จำนวนมาก และล้างสถานะผิดปกติ'},
 pr_bless:{n:'พรแห่งเทพ',j:'priest',m:10,t:'buff',sp:l=>40,dur:l=>90,bf:l=>({atkPct:5+l,matkPct:5+l}),cd:1,d:'ATK และ MATK เพิ่มขึ้น'},
 as_venomb:{n:'ใบมีดพิษคู่',j:'assassin',m:10,t:'dmg',hits:l=>2,mul:l=>1.2+.2*l,inf:['poison',40],sp:l=>16+l,cd:.8,d:'ฟันคู่อาบพิษ'},
 as_cloak:{n:'อำพรางกาย',j:'assassin',m:10,t:'buff',sp:l=>25,dur:l=>30+3*l,bf:l=>({flee:20+3*l,crit:10}),cd:1,d:'หลบหลีกและคริติคอลสูงขึ้น'},
 as_exec:{n:'ประหาร',j:'assassin',m:10,t:'dmg',mul:l=>3+.5*l,sp:l=>30+2*l,cd:4,d:'ปลิดชีพเป้าหมายด้วยแรงมหาศาล'},
 sm_quake:{n:'ทุบแผ่นดิน',j:'smith',m:10,t:'aoe',self:1,el:'earth',r:130,mul:l=>1.2+.25*l,inf:['stun',20],sp:l=>25+2*l,cd:2.5,d:'ทุบพื้นสะเทือนรอบตัว (ดิน)'},
 sm_over:{n:'หลอมเกินขีด',j:'smith',m:10,t:'buff',sp:l=>30,dur:l=>45,bf:l=>({atkPct:12+l}),cd:1,d:'ATK เพิ่มขึ้นมาก'},
 sm_anvil:{n:'ร่างทั่งเหล็ก',j:'smith',m:10,t:'pas',b:l=>({def:2*l,hpPct:l}),d:'DEF และ MaxHP เพิ่มขึ้น'},
});
Object.assign(SK,{
 dl_storm:{n:'พายุใบมีดคู่',j:'duelist',m:10,core:1,t:'dmg',hits:l=>4+Math.floor(l/3),mul:l=>.55+.08*l,sp:l=>18+2*l,cd:1,d:'สกิลหลัก · ฟันสองมือรัวหลายครั้ง'},
 dl_flow:{n:'จังหวะไหลลื่น',j:'duelist',m:10,t:'pas',b:l=>({aspd:2*l,crit:l}),d:'ตีเร็วขึ้น · คริขึ้น'},
 dl_feint:{n:'หลอกล่อ',j:'duelist',m:10,t:'buff',sp:l=>20,dur:l=>30+3*l,bf:l=>({flee:15+2*l}),cd:1,d:'หลบหลีกสูงขึ้นชั่วคราว'},
 dl_cross:{n:'กากบาทพิฆาต',j:'duelist',m:10,t:'dmg',mul:l=>2.4+.4*l,inf:['bleed',30],sp:l=>20+l,cd:1.5,d:'ฟันไขว้ทำเลือดไหล'},
 dl_spin:{n:'ระบำใบมีด',j:'duelist',m:10,t:'aoe',self:1,r:110,hits:l=>2,mul:l=>.9+.15*l,sp:l=>26+2*l,cd:2,d:'หมุนตัวฟันรอบทิศ'},
 dl_edge:{n:'คมเฉียบ',j:'duelist',m:10,t:'pas',b:l=>({atk:4*l,hit:2*l}),d:'ATK และความแม่นยำเพิ่มขึ้น'},
 rv_blood:{n:'สังเวยโลหิต',j:'reaver',m:10,core:1,t:'dmg',mul:l=>2.6+.45*l,sp:l=>16+l,cd:1,d:'สกิลหลัก · ฟาดสุดแรงด้วยพลังเลือด'},
 rv_thirst:{n:'กระหายเลือด',j:'reaver',m:10,t:'pas',b:l=>({ls:.8*l}),d:'ดูดเลือด 0.8% ต่อเลเวล'},
 rv_rage:{n:'คลั่งโลหิต',j:'reaver',m:10,t:'buff',sp:l=>25,dur:l=>40,bf:l=>({atkPct:12+2*l,red:-10}),cd:1,d:'ATK เพิ่มมาก แต่โดนแรงขึ้น'},
 rv_cleave:{n:'ฟาดกวาดโลหิต',j:'reaver',m:10,t:'aoe',r:110,mul:l=>1.5+.3*l,inf:['bleed',25],sp:l=>24+2*l,cd:1.8,d:'ฟาดกวาดทำเลือดไหล'},
 rv_hide:{n:'หนังเหล็ก',j:'reaver',m:10,t:'pas',b:l=>({hpPct:2*l,def:l}),d:'MaxHP และ DEF เพิ่มขึ้น'},
 rv_leap:{n:'กระโจนสังหาร',j:'reaver',m:10,t:'dmg',mul:l=>2+.35*l,rng:220,inf:['stun',20],sp:l=>20+l,cd:2,d:'กระโจนใส่จากระยะกลาง'},
 sg_prism:{n:'ปริซึมธาตุ',j:'sage',m:10,core:1,t:'aoe',mag:1,r:110,hits:l=>4,mul:l=>.55+.1*l,rng:340,sp:l=>40+4*l,cd:2.5,d:'สกิลหลัก · ระเบิดธาตุทั้งสี่วงกว้าง'},
 sg_wind:{n:'กระแสวายุ',j:'sage',m:10,t:'dmg',mag:1,el:'wind',hits:l=>2+Math.floor(l/4),mul:l=>1+.1*l,rng:340,sp:l=>18+2*l,cd:.8,d:'ใบมีดลมหลายใบ (ลม)'},
 sg_earth:{n:'หนามศิลา',j:'sage',m:10,t:'aoe',mag:1,el:'earth',r:90,mul:l=>1.1+.2*l,inf:['stun',15],rng:340,sp:l=>28+2*l,cd:2,d:'หนามหินพุ่งจากพื้น (ดิน)'},
 sg_mind:{n:'จิตปราชญ์',j:'sage',m:10,t:'pas',b:l=>({matkPct:1.5*l,spPct:2*l}),d:'MATK และ MaxSP เพิ่มขึ้น'},
 sg_flow:{n:'ห้วงสมาธิ',j:'sage',m:10,t:'buff',sp:l=>30,dur:l=>60,bf:l=>({spr:4+l,matk:5*l}),cd:1,d:'ฟื้น SP เร็วขึ้น · MATK เพิ่ม'},
 sg_ice:{n:'ธารน้ำแข็ง',j:'sage',m:10,t:'aoe',mag:1,el:'water',r:100,mul:l=>.9+.18*l,inf:['freeze',20],rng:340,sp:l=>30+3*l,cd:2.5,d:'น้ำแข็งแผ่เป็นวง (น้ำ)'},
 wl_curse:{n:'คำสาปเน่าเปื่อย',j:'warlock',m:10,core:1,t:'aoe',mag:1,el:'shadow',r:120,mul:l=>1.5+.35*l,inf:['poison',50],rng:340,sp:l=>34+3*l,cd:2,d:'สกิลหลัก · สาปวงกว้าง ติดพิษเกือบแน่นอน'},
 wl_hex:{n:'สาปเผาไหม้',j:'warlock',m:10,t:'dmg',mag:1,el:'fire',mul:l=>1.4+.2*l,inf:['burn',45],rng:340,sp:l=>18+2*l,cd:1,d:'สาปให้ลุกไหม้ (ไฟ)'},
 wl_drain:{n:'ดูดวิญญาณ',j:'warlock',m:10,t:'dmg',mag:1,el:'shadow',hits:l=>2,mul:l=>1+.15*l,rng:320,sp:l=>22+2*l,cd:1.2,d:'ดูดพลังชีวิตศัตรู (มืด)'},
 wl_dark:{n:'พันธะความมืด',j:'warlock',m:10,t:'pas',b:l=>({matkPct:2*l}),d:'MATK +2%/เลเวล'},
 wl_frost:{n:'สาปเยือกแข็ง',j:'warlock',m:10,t:'dmg',mag:1,el:'water',mul:l=>1.2+.2*l,inf:['freeze',35],rng:340,sp:l=>20+2*l,cd:1.5,d:'สาปให้แข็งทื่อ (น้ำ)'},
 wl_pact:{n:'สัญญาปีศาจ',j:'warlock',m:10,t:'buff',sp:l=>40,dur:l=>45,bf:l=>({matkPct:15+2*l,ls:3}),cd:1,d:'MATK เพิ่มมาก ดูดเลือดเล็กน้อย'},
 rg_beast:{n:'ฝูงพยัคฆ์',j:'ranger',m:10,core:1,t:'aoe',r:110,hits:l=>3,mul:l=>.7+.12*l,rng:300,sp:l=>30+3*l,cd:2,d:'สกิลหลัก · เรียกสัตว์ป่าขย้ำฝูงมอน'},
 rg_snare:{n:'บ่วงเถาวัลย์',j:'ranger',m:10,t:'aoe',el:'earth',r:100,mul:l=>.8+.15*l,inf:['stun',30],rng:300,sp:l=>22+l,cd:2,d:'กับดักเถาวัลย์ตรึงศัตรู (ดิน)'},
 rg_pierce:{n:'ศรทะลวงป่า',j:'ranger',m:10,t:'dmg',mul:l=>2.2+.35*l,rng:360,sp:l=>16+l,cd:1,d:'ยิงศรแรงทะลวง'},
 rg_wild:{n:'ใจพงไพร',j:'ranger',m:10,t:'pas',b:l=>({atk:3*l,flee:l}),d:'ATK และหลบหลีกเพิ่มขึ้น'},
 rg_rain:{n:'ฝนหนามพิษ',j:'ranger',m:10,t:'aoe',r:120,hits:l=>2,mul:l=>.8+.15*l,inf:['poison',30],rng:320,sp:l=>30+3*l,cd:2.5,d:'ห่าศรพิษวงกว้าง'},
 rg_camo:{n:'พรางกายในป่า',j:'ranger',m:10,t:'buff',sp:l=>22,dur:l=>40,bf:l=>({flee:10+2*l,crit:5+l}),cd:1,d:'หลบและคริเพิ่ม'},
 bd_song:{n:'บทเพลงนักรบ',j:'bard',m:10,core:1,t:'buff',sp:l=>30,dur:l=>90,bf:l=>({atkPct:8+l,aspd:5+l,spd:10}),cd:1,d:'สกิลหลัก · เพลงบัฟพลังโจมตีและความเร็ว'},
 bd_lull:{n:'เพลงกล่อมหลับ',j:'bard',m:10,t:'aoe',self:1,r:130,mul:l=>.5+.1*l,inf:['stun',35],sp:l=>26+2*l,cd:3,d:'เพลงทำให้ศัตรูรอบตัวมึนงง'},
 bd_shot:{n:'ศรท่วงทำนอง',j:'bard',m:10,t:'dmg',hits:l=>2+Math.floor(l/4),mul:l=>.9+.12*l,rng:340,sp:l=>14+l,cd:.8,d:'ยิงศรตามจังหวะเพลงหลายดอก'},
 bd_ballad:{n:'บทเพลงเยียวยา',j:'bard',m:10,t:'heal',sp:l=>20+2*l,amt:l=>60+40*l,cd:2,d:'ร้องเพลงฟื้น HP'},
 bd_muse:{n:'แรงบันดาลใจ',j:'bard',m:10,t:'pas',b:l=>({spr:.4*l,expb:l}),d:'ฟื้น SP เร็วขึ้น · EXP เพิ่มขึ้น'},
 bd_echo:{n:'เสียงสะท้อน',j:'bard',m:10,t:'aoe',r:110,mul:l=>1.1+.22*l,rng:300,sp:l=>26+2*l,cd:2,d:'คลื่นเสียงกระแทกเป็นวง'},
 mk_fist:{n:'หมัดพันครา',j:'monk',m:10,core:1,t:'dmg',hits:l=>5+Math.floor(l/2),mul:l=>.4+.06*l,sp:l=>18+2*l,cd:1,d:'สกิลหลัก · ต่อยรัวจนนับไม่ทัน'},
 mk_chi:{n:'ลมปราณ',j:'monk',m:10,t:'pas',b:l=>({hpPct:1.5*l,aspd:l}),d:'MaxHP และความเร็วตีเพิ่มขึ้น'},
 mk_palm:{n:'ฝ่ามือสะท้านฟ้า',j:'monk',m:10,t:'dmg',el:'holy',mul:l=>2.6+.45*l,inf:['stun',25],sp:l=>22+2*l,cd:1.8,d:'ฝ่ามือแสงกระแทกแรง (แสง)'},
 mk_iron:{n:'กายวัชระ',j:'monk',m:10,t:'buff',sp:l=>25,dur:l=>45,bf:l=>({red:10+l,def:3*l}),cd:1,d:'ลดดาเมจที่ได้รับ'},
 mk_kick:{n:'ลูกเตะหมุน',j:'monk',m:10,t:'aoe',self:1,r:100,mul:l=>1.2+.2*l,sp:l=>20+l,cd:1.5,d:'เตะหมุนรอบตัว'},
 mk_med:{n:'สมาธิภาวนา',j:'monk',m:10,t:'heal',sp:l=>16+l,amt:l=>50+35*l,cd:3,d:'นั่งสมาธิฟื้น HP'},
 ex_banish:{n:'ขับไล่วิญญาณ',j:'exorcist',m:10,core:1,t:'aoe',mag:1,holy:1,el:'holy',r:120,mul:l=>1.6+.36*l,rng:320,sp:l=>34+3*l,cd:2,d:'สกิลหลัก · แสงขับไล่ แรงมากกับผีและอันเดด'},
 ex_seal:{n:'ยันต์ผนึก',j:'exorcist',m:10,t:'dmg',mag:1,holy:1,el:'holy',mul:l=>1.6+.25*l,inf:['stun',30],rng:320,sp:l=>18+2*l,cd:1.2,d:'แปะยันต์ผนึกศัตรู (แสง)'},
 ex_ward:{n:'วงคุ้มภัย',j:'exorcist',m:10,t:'buff',sp:l=>30,dur:l=>60,bf:l=>({mdef:10+2*l,red:8}),cd:1,d:'ต้านเวทและลดดาเมจ'},
 ex_faith:{n:'ศรัทธาแน่วแน่',j:'exorcist',m:10,t:'pas',b:l=>({matkPct:1.5*l,hpr:.4*l}),d:'MATK และฟื้น HP เพิ่มขึ้น'},
 ex_bell:{n:'ระฆังไล่ผี',j:'exorcist',m:10,t:'aoe',self:1,mag:1,holy:1,el:'holy',r:140,mul:l=>.9+.15*l,sp:l=>28+2*l,cd:2.5,d:'ตีระฆังศักดิ์สิทธิ์รอบตัว'},
 ex_mend:{n:'น้ำมนต์',j:'exorcist',m:10,t:'heal',cure:1,sp:l=>22+2*l,amt:l=>80+50*l,cd:2.5,d:'ฟื้น HP และล้างสถานะผิดปกติ'},
 ro_ambush:{n:'ซุ่มโจมตี',j:'rogue',m:10,core:1,t:'dmg',mul:l=>3+.5*l,sp:l=>20+2*l,cd:1.5,d:'สกิลหลัก · โผล่จากเงาแทงแรงมาก'},
 ro_pick:{n:'ล้วงกระเป๋า',j:'rogue',m:10,t:'pas',b:l=>({drop:3*l}),d:'อัตราดรอป +3%/เลเวล'},
 ro_dirty:{n:'ทรายเข้าตา',j:'rogue',m:10,t:'dmg',mul:l=>1+.15*l,inf:['stun',40],sp:l=>12,cd:1.5,d:'ปาทรายใส่ตา มีโอกาสมึนงงสูง'},
 ro_shot:{n:'ยิงลอบกัด',j:'rogue',m:10,t:'dmg',mul:l=>1.8+.3*l,rng:340,sp:l=>14+l,cd:.8,d:'ยิงจากระยะไกลแบบไม่ให้ตั้งตัว'},
 ro_trick:{n:'เล่ห์เหลี่ยม',j:'rogue',m:10,t:'buff',sp:l=>20,dur:l=>40,bf:l=>({crit:8+l,flee:8}),cd:1,d:'คริและหลบเพิ่ม'},
 ro_gang:{n:'รุมกระทืบ',j:'rogue',m:10,t:'aoe',r:90,hits:l=>2,mul:l=>1+.18*l,sp:l=>24+2*l,cd:2,d:'ตีรัวใส่กลุ่มศัตรู'},
 nj_star:{n:'ดาวกระจายเงา',j:'ninja',m:10,core:1,t:'aoe',r:110,hits:l=>3+Math.floor(l/4),mul:l=>.6+.1*l,rng:320,sp:l=>24+2*l,cd:1.5,d:'สกิลหลัก · ปาดาวกระจายหลายลูกใส่ฝูงมอน'},
 nj_blink:{n:'ร่างพริบตา',j:'ninja',m:10,t:'buff',sp:l=>22,dur:l=>30+3*l,bf:l=>({flee:20+3*l,spd:15}),cd:1,d:'หลบหลีกสูงมาก วิ่งเร็ว'},
 nj_slash:{n:'ฟันจันทร์เสี้ยว',j:'ninja',m:10,t:'dmg',mul:l=>2.3+.4*l,inf:['bleed',30],sp:l=>18+l,cd:1,d:'ฟันเร็วเป็นเสี้ยวจันทร์'},
 nj_smoke:{n:'ม่านควันพิษ',j:'ninja',m:10,t:'aoe',self:1,r:120,mul:l=>.6+.12*l,inf:['poison',40],sp:l=>22+l,cd:2.5,d:'ควันพิษรอบตัว'},
 nj_way:{n:'วิถีเงา',j:'ninja',m:10,t:'pas',b:l=>({crit:1.2*l,aspd:l}),d:'คริและความเร็วตีเพิ่มขึ้น'},
 nj_kill:{n:'พริบตาประหาร',j:'ninja',m:10,t:'dmg',mul:l=>3.2+.55*l,sp:l=>34+2*l,cd:4,d:'ฟันเดียวปลิดชีพ'},
 al_bomb:{n:'ขวดระเบิด',j:'alch',m:10,core:1,t:'aoe',el:'fire',r:100,mul:l=>1.6+.34*l,inf:['burn',30],rng:300,sp:l=>22+2*l,cd:1.2,d:'สกิลหลัก · ปาขวดระเบิดไฟเป็นวง'},
 al_acid:{n:'น้ำกรดกัดกร่อน',j:'alch',m:10,t:'dmg',mul:l=>1.6+.25*l,inf:['poison',40],rng:280,sp:l=>16+l,cd:1,d:'สาดกรดใส่เป้าหมาย'},
 al_brew:{n:'ยาสูตรพิเศษ',j:'alch',m:10,t:'heal',cure:1,sp:l=>18+2*l,amt:l=>80+60*l,cd:2.5,d:'ดื่มยาปรุงเอง ฟื้น HP มาก'},
 al_lab:{n:'ห้องทดลอง',j:'alch',m:10,t:'pas',b:l=>({atk:3*l,matk:3*l}),d:'ATK และ MATK เพิ่มขึ้น'},
 al_frost:{n:'ขวดน้ำแข็ง',j:'alch',m:10,t:'aoe',el:'water',r:90,mul:l=>1+.2*l,inf:['freeze',30],rng:300,sp:l=>22+2*l,cd:2,d:'ขวดระเบิดน้ำแข็ง (น้ำ)'},
 al_tonic:{n:'ยาบำรุงกำลัง',j:'alch',m:10,t:'buff',sp:l=>25,dur:l=>60,bf:l=>({atkPct:6+l,aspd:6+l}),cd:1,d:'ATK และความเร็วตีเพิ่ม'},
 mc_cleave:{n:'ขวานรับจ้าง',j:'merc',m:10,core:1,t:'aoe',r:100,mul:l=>1.6+.32*l,sp:l=>20+2*l,cd:1.2,d:'สกิลหลัก · ฟาดขวานหนักใส่ทุกตัวรอบเป้า'},
 mc_paid:{n:'จ่ายครบรับเต็ม',j:'merc',m:10,t:'buff',sp:l=>20,zc:l=>200*l,dur:l=>60,bf:l=>({atkPct:15+2*l,red:10}),cd:1,d:'จ่ายเงินแลกพลังโจมตีและเกราะ'},
 mc_tough:{n:'ทหารผ่านศึก',j:'merc',m:10,t:'pas',b:l=>({hpPct:2*l,def:1.5*l}),d:'MaxHP และ DEF เพิ่มขึ้น'},
 mc_bash:{n:'กระแทกโล่',j:'merc',m:10,t:'dmg',mul:l=>1.8+.3*l,inf:['stun',35],sp:l=>16+l,cd:1.5,d:'กระแทกให้มึนงง'},
 mc_war:{n:'เสียงศึก',j:'merc',m:10,t:'aoe',self:1,r:130,mul:l=>.9+.18*l,sp:l=>26+2*l,cd:2.5,d:'คำรามแล้วฟาดรอบตัว'},
 mc_loot:{n:'ค่าจ้างพิเศษ',j:'merc',m:10,t:'pas',b:l=>({over:2*l,drop:l}),d:'ขายของแพงขึ้น · ดรอปเพิ่ม'},
});
Object.assign(SK,{
 mr_crescent:{n:'เคียวเสี้ยวจันทร์',j:'moonr',m:10,core:1,t:'aoe',el:'shadow',r:120,hits:l=>3,mul:l=>.9+.15*l,sp:l=>30+3*l,cd:1.5,d:'สกิลหลัก · ฟันเคียวเงาจันทร์รอบเป้า (มืด)'},
 mr_eclipse:{n:'สุริยุปราคา',j:'moonr',m:10,t:'buff',sp:l=>40,dur:l=>60,bf:l=>({atkPct:15+2*l,crit:10,flee:10}),cd:1,d:'ATK คริ และหลบหลีกเพิ่มมาก'},
 mr_night:{n:'บุตรแห่งราตรี',j:'moonr',m:10,t:'pas',b:l=>({atkPct:2*l,ls:.5*l}),d:'ATK และดูดเลือดเพิ่มขึ้น'},
 mr_fall:{n:'จันทร์ร่วง',j:'moonr',m:10,t:'dmg',el:'shadow',mul:l=>3.5+.6*l,inf:['stun',30],sp:l=>36+2*l,cd:3,d:'ฟันจันทร์ร่วงใส่เป้าเดียว (มืด)'},
 mr_veil:{n:'ม่านราตรี',j:'moonr',m:10,t:'aoe',self:1,el:'shadow',r:150,mul:l=>1.2+.2*l,inf:['poison',40],sp:l=>40+3*l,cd:3,d:'ม่านมืดกัดกร่อนรอบตัว'},
 ar_bomb:{n:'ระเบิดอาคม',j:'arcan',m:10,core:1,t:'aoe',mag:1,el:'fire',r:120,hits:l=>2,mul:l=>.9+.16*l,rng:300,inf:['burn',35],sp:l=>30+3*l,cd:1.6,d:'สกิลหลัก · ขว้างขวดระเบิดอาคมใส่ฝูง (ไฟ)'},
 ar_acid:{n:'กรดกัดกร่อน',j:'arcan',m:10,t:'dmg',mag:1,el:'earth',mul:l=>3+.5*l,rng:320,inf:['poison',50],sp:l=>28+2*l,cd:2.4,d:'สาดกรดใส่เป้าเดียว ติดพิษ'},
 ar_elix:{n:'ยาอายุวัฒนะ',j:'arcan',m:10,t:'buff',sp:l=>40,dur:l=>60,bf:l=>({matkPct:12+2*l,hpr:5,spr:3}),cd:1,d:'MATK และการฟื้นฟูเพิ่ม'},
 ar_mast:{n:'ปรมาจารย์ปรุง',j:'arcan',m:10,t:'pas',b:l=>({matkPct:2*l,int:l}),d:'MATK และ INT เพิ่มขึ้น'},
 gb_dice:{n:'ทอยลูกเต๋ามรณะ',j:'gamb',m:10,core:1,t:'dmg',mul:l=>(1+.22*l)*RI(1,6)/2,rng:260,sp:l=>26+2*l,cd:1.2,d:'สกิลหลัก · ดาเมจสุ่ม 0.5-3 เท่าตามแต้มเต๋า'},
 gb_card:{n:'สำรับไพ่พิฆาต',j:'gamb',m:10,t:'aoe',r:110,hits:l=>3,mul:l=>.7+.12*l,rng:280,sp:l=>30+3*l,cd:1.8,d:'ปาไพ่ทั้งสำรับใส่ฝูง'},
 gb_luck:{n:'คืนนี้ดวงขึ้น',j:'gamb',m:10,t:'buff',sp:l=>40,dur:l=>60,bf:l=>({crit:15+l,luk:10+l,atkPct:10}),cd:1,d:'คริ LUK และ ATK เพิ่มมาก'},
 gb_fort:{n:'โชคชะตาเข้าข้าง',j:'gamb',m:10,t:'pas',b:l=>({luk:l,crit:.8*l}),d:'LUK และคริเพิ่มขึ้น'},
 tr_quake:{n:'ทุบแผ่นดิน',j:'trackr',m:10,core:1,t:'aoe',self:1,el:'earth',r:150,hits:l=>2,mul:l=>1+.18*l,inf:['stun',20],sp:l=>32+3*l,cd:1.8,d:'สกิลหลัก · ทุบพื้นรอบตัว มอนมึน (ดิน)'},
 tr_snipe:{n:'ยิงจุดอ่อน',j:'trackr',m:10,t:'dmg',el:'wind',mul:l=>3.2+.55*l,rng:380,sp:l=>30+2*l,cd:2.2,d:'ยิงไกลใส่เป้าเดียว (ลม)'},
 tr_sense:{n:'สัญชาตญาณนักล่า',j:'trackr',m:10,t:'buff',sp:l=>40,dur:l=>60,bf:l=>({atkPct:12+l,hit:20,flee:10}),cd:1,d:'ATK HIT และหลบเพิ่ม'},
 tr_hunt:{n:'นักล่าโดยกำเนิด',j:'trackr',m:10,t:'pas',b:l=>({atkPct:2*l,crit:.5*l}),d:'ATK และคริเพิ่มขึ้น'},
 sb_chorus:{n:'ประสานวิญญาณ',j:'soulb',m:10,core:1,t:'aoe',mag:1,el:'ghost',r:130,hits:l=>3,mul:l=>.8+.15*l,rng:320,sp:l=>36+3*l,cd:2,d:'สกิลหลัก · เรียกวิญญาณโจมตีเป็นวง'},
 sb_link:{n:'สายใยวิญญาณ',j:'soulb',m:10,t:'pas',b:l=>({matkPct:2*l,hpPct:l}),d:'MATK และ MaxHP เพิ่มขึ้น · ภูตพันธะแรงขึ้นมาก'},
 sb_ward:{n:'วิญญาณพิทักษ์',j:'soulb',m:10,t:'buff',sp:l=>30,dur:l=>40,bf:l=>({shield:.12+.02*l}),cd:10,d:'โล่วิญญาณดูดซับดาเมจ'},
 sb_drain:{n:'ดูดวิญญาณ',j:'soulb',m:10,t:'dmg',mag:1,el:'ghost',hits:l=>2,mul:l=>1.4+.2*l,rng:320,sp:l=>24+2*l,cd:1,d:'ดึงวิญญาณศัตรูออกมา'},
 sb_mend:{n:'ปลอบโยนวิญญาณ',j:'soulb',m:10,t:'heal',cure:1,sp:l=>26+2*l,amt:l=>120+80*l,cd:3,d:'ฟื้น HP และล้างสถานะ'},
 or_burst:{n:'แสงต้นกำเนิด',j:'origin',m:10,core:1,t:'aoe',mag:1,holy:1,el:'holy',r:140,hits:l=>2,mul:l=>1.2+.22*l,rng:320,sp:l=>40+4*l,cd:2,d:'สกิลหลัก · ปลดปล่อยพลังผลึกต้นกำเนิด'},
 or_shard:{n:'หอกผลึก',j:'origin',m:10,t:'dmg',mul:l=>2.6+.45*l,rng:280,sp:l=>22+2*l,cd:1,d:'ขว้างหอกผลึกทะลวง'},
 or_core:{n:'แกนผลึก',j:'origin',m:10,t:'pas',b:l=>({str:l,agi:l,vit:l,int:l,dex:l,luk:l}),d:'ค่าพลังทุกอย่าง +1/เลเวล'},
 or_aegis:{n:'ปราการผลึก',j:'origin',m:10,t:'buff',sp:l=>40,dur:l=>60,bf:l=>({red:15+l,atkPct:10,matkPct:10}),cd:1,d:'ลดดาเมจ เพิ่ม ATK และ MATK'},
 or_renew:{n:'ฟื้นคืนผลึก',j:'origin',m:10,t:'heal',cure:1,sp:l=>30+3*l,amt:l=>200+120*l,cd:4,d:'ฟื้น HP จำนวนมาก'},
});
const PSK={fang:{n:'เขี้ยวฉีก',d:'ตีมีโอกาสทำให้เลือดไหล'},blaze:{n:'เปลวนรก',d:'ทุก 6 วิ ระเบิดไฟใส่มอนรอบเป้า'},rime:{n:'ลมเยือกแข็ง',d:'ตีมีโอกาสแช่แข็ง'},venom:{n:'พิษร้าย',d:'ตีมีโอกาสติดพิษ'},
 mend:{n:'พันธะเยียวยา',d:'ฟื้น HP ให้เรา 4% ทุก 8 วิ'},ward:{n:'ปราการวิญญาณ',d:'เราได้รับดาเมจลดลง 8%'},greed:{n:'ตะกละทอง',d:'เก็บ Zeny ได้ +25%'},hunt:{n:'สัญชาตญาณล่า',d:'EXP +8%'},fury:{n:'คลั่งเลือด',d:'ภูตตีแรงขึ้น 40%'}};
const PSKK=Object.keys(PSK);
const pet=()=>P.pets&&P.pet!=null?P.pets[P.pet]:null;
const petNext=l=>Math.floor(30+l*l*18);
function petAtk(q){const d=MB[q.id],has=k=>q.sk===k||q.sk2===k;return Math.round((8+d.lv*2.4+q.lv*5)*(has('fury')?1.4:1)*(1+Math.floor((q.bond||0)/25)*.1)*(q.aw?1.25:1)*(q.ev?1.5:1)*(P.job==='soulb'?1.8:1)*(1+((d.atkM||1)-1)*.3))}
function bindMob(g){const m=RT.tg;if(!m||m.dead)return msg('แตะเลือกมอนที่จะผนึกก่อน','#f99'),false;if(m.d.boss||m.d.mini)return msg('บอสแข็งแกร่งเกินจะผนึกได้','#f99'),false;
 if(D(P,m)>280)return msg('อยู่ไกลเกินไป เข้าใกล้อีกนิด','#f99'),false;const hp=m.hp/m.mhp;if(g<100&&hp>.35)return msg('ทำให้ HP มันเหลือไม่ถึง 35% ก่อน','#f99'),false;
 P.pets=P.pets||[];if(P.pets.length>=12)return msg('ภูตเต็ม 12 ตัวแล้ว ปล่อยบางตัวก่อน','#f99'),false;
 const ch=g>=100?100:cl(12+g+(1-hp)*35-Math.max(0,m.lv-PL())*1.5,3,95);fx(m.x,m.y-10,50,'#9ad8ff',.6);
 if(Math.random()*100<ch){m.dead=true;m.gone=1;m.dieT=gt;if(RT.tg===m)RT.tg=null;const q={id:m.d.id,lv:1,ex:0,sk:PSKK[RI(0,PSKK.length-1)]};P.pets.push(q);if(P.pet==null)P.pet=P.pets.length-1;loadMon(m.d.spr||m.d.id);
  ban('ผนึกสำเร็จ! ได้ภูต '+m.d.n);msg('ภูต '+m.d.n+' · พลัง: '+PSK[q.sk].n,'#bfe8ff');burst(m.x,m.y,'holy',18);calc()}
 else{msg('ผนึกล้มเหลว ('+Math.round(ch)+'%) มันโกรธแล้ว!','#ff9a7a');m.agg=1;txt(m.x,m.y-40,'ล้มเหลว','#ff9a7a')}return true}
function updPet(dt){const q=pet();if(!q||P.dead)return;let o=RT.pet;if(!o||o.id!==q.id)o=RT.pet={id:q.id,x:P.x-30,y:P.y,fx:1,ph:R(0,6),cd:1,ht:8,bt:6};
 const t=RT.tg&&!RT.tg.dead?RT.tg:null;let gx,gy;if(t){gx=t.x+(o.x<t.x?-t.r-12:t.r+12);gy=t.y}else{gx=P.x-RT.face*30;gy=P.y-6}
 const dx=gx-o.x,dy=gy-o.y,d=Math.hypot(dx,dy);o.mv=d>6;if(d>500){o.x=P.x;o.y=P.y}else if(o.mv){const v=Math.min(d,(t?210:S.spd*1.1)*dt);o.x+=dx/d*v;o.y+=dy/d*v;if(Math.abs(dx)>1)o.fx=dx<0?-1:1}
 o.cd-=dt;if(t&&Math.hypot(t.x-o.x,t.y-o.y)<t.r+40&&o.cd<=0){o.cd=1.4;o.atkT=gt;o.fx=t.x<o.x?-1:1;const a=Math.round(petAtk(q)*R(.9,1.1)*elm(MB[q.id].el||'neu',t.d.el||'neu'));hurt(t,Math.max(1,a),'#9ad8ff',false,true);
  if(!t.dead){if((q.sk==='fang'||q.sk2==='fang')&&Math.random()<.2)inflictM(t,'bleed');if((q.sk==='venom'||q.sk2==='venom')&&Math.random()<.25)inflictM(t,'poison');if((q.sk==='rime'||q.sk2==='rime')&&Math.random()<.12)inflictM(t,'freeze')}}
 if((q.sk==='blaze'||q.sk2==='blaze')&&t){o.bt-=dt;if(o.bt<=0){o.bt=6;fx(t.x,t.y,70,'#ff7a3a',.5);burst(t.x,t.y,'fire',12);for(const m of RT.mobs)if(!m.dead&&Math.hypot(m.x-t.x,m.y-t.y)<70)hurt(m,Math.round(petAtk(q)*1.6),'#ff9a5a',false,true)}}
 if(q.sk==='mend'||q.sk2==='mend'){o.ht-=dt;if(o.ht<=0){o.ht=8;if(P.hp<S.maxhp){const a=Math.round(S.maxhp*.04);P.hp=Math.min(S.maxhp,P.hp+a);txt(P.x,P.y-44,'+'+a,'#9ad8ff')}}}}
function petGain(ex,d){const q=pet();if(!q)return;q.bond=q.bond||0;const ob=q.bond;q.bond=Math.min(100,q.bond+.3);for(const th of[25,50,75,100])if(ob<th&&q.bond>=th){const el=MB[q.id].el||'neu',L=PSTORY[el]||PSTORY.neu;ban('ภูต '+MB[q.id].n+' เปิดใจกับเจ้า');msg('「'+L[th/25-1]+'」','#ffc8e0');if(th===50&&!q.aw){q.pq=0;msg('ภารกิจภูต: ปราบ '+MB[q.id].n+' 40 ตัวขณะที่มันอยู่ด้วย เพื่อปลุกพลังแฝง','#ffd36a')}}
 if(d&&q.pq!=null&&!q.aw&&d.id===q.id){q.pq++;if(q.pq>=40){q.aw=1;let n;do n=PSKK[RI(0,PSKK.length-1)];while(n===q.sk);q.sk2=n;ban('ปลุกพลังแฝงของ '+MB[q.id].n+'!');msg('ภูตได้พลังที่สอง: '+PSK[n].n,'#ffd36a');calc()}}
 if(q.lv>=50)return;q.ex+=Math.round(ex*.35);while(q.lv<50&&q.ex>=petNext(q.lv)){q.ex-=petNext(q.lv);q.lv++;msg('ภูต '+MB[q.id].n+' เลเวลอัปเป็น '+q.lv,'#9ad8ff')}}
function drawPet(o){const d=MB[o.id];if(!d)return;const Q=MSPR[d.spr],fake={...o,d:{spr:d.spr,ms:(Q?Math.min(.6,34/((Q.h||60)*(Q.k||.5))):.55)*((pet()||{}).ev?1.4:1),sz:.6,col:d.col,sh:d.sh,el:d.el},dead:false,r:8,hf:0};
 const a0=cx.globalAlpha;cx.globalAlpha=a0*(.2+.08*Math.sin(gt*3));el(o.x,o.y,(pet()||{}).ev?22:14,(pet()||{}).ev?8:5,(pet()||{}).ev?'#ffd36a':'#9ad8ff');cx.globalAlpha=a0;
 if(d.spr&&MSPR[d.spr]&&MIMG[d.spr]&&MIMG[d.spr].complete&&MIMG[d.spr].naturalWidth)drawMonSpr(fake);else pixC(o,o.x,o.y,.8,(o.fx||1)+'',()=>drawMob({...fake,x:0,y:0,_pc:null}))}
const PASV={novice:['ใจสู้',{hpPct:5}],sword:['เลือดนักรบ',{hpPct:10,def:5}],knight:['ปราการเหล็ก',{red:8,hpPct:10}],mage:['จิตเวท',{matkPct:10,spPct:10}],wizard:['มหาเวท',{matkPct:15,mdef:10}],
 archer:['ตาเหยี่ยว',{hit:15,crit:3}],hunter:['นักล่าเงา',{atkPct:8,crit:5}],acol:['พรศักดิ์สิทธิ์',{spr:2,mdef:8}],priest:['แสงคุ้มครอง',{hpr:3,red:5}],thief:['ฝีเท้าเงา',{flee:15,spd:8}],assassin:['เงามรณะ',{crit:8,atkPct:8}],merch:['หัวการค้า',{disc:10,over:10}],smith:['มือช่าง',{atkPct:10,refine:5}]};
Object.assign(PASV,PASV_ADD);Object.assign(PASV,{moonr:['ทายาทจันทรา',{atkPct:10,crit:6}],soulb:['หัวใจวิญญาณ',{matkPct:10,spPct:15}],origin:['ผลึกในอก',{hpPct:15,atkPct:6,matkPct:6}],arcan:['เลือดนักปรุง',{matkPct:12,hpr:3}],gamb:['ดวงเฮง',{luk:10,crit:8}],trackr:['จมูกนักล่า',{atkPct:8,hit:15}]});

const HAIRC=['#1a1614','#3a2a20','#5a3a2a','#8a5a32','#c88a3a','#e0c070','#d8d0c8','#8a2a2a','#3a5a9a','#5a3a7a'],EYEC=['#1a1418','#4a2a1a','#2a4a8a','#2a6a4a','#8a2a2a','#7a4aa0','#c8a040','#9ad8ff'];
Object.assign(MSPR,{"h_drift":{"h":70,"an":{"attack":[[0,0,117,164,-48,-163],[118,0,118,170,-50,-170],[237,0,186,134,-121,-133],[424,0,147,139,-85,-139]],"walk":[[572,0,107,141,-44,-140],[680,0,105,154,-40,-154],[786,0,103,149,-40,-148],[890,0,106,144,-44,-144]]},"nm":"ดาบพเนจร","k":0.5},"h_eknight":{"h":70,"an":{"attack":[[0,0,110,182,-39,-181],[111,0,111,187,-39,-186],[223,0,176,127,-94,-126],[400,0,104,157,-51,-156]],"walk":[[505,0,99,140,-39,-139],[605,0,100,158,-36,-157],[706,0,103,149,-40,-148],[810,0,104,148,-40,-148]]},"nm":"อัศวินเงาสะท้อน","k":0.5},"h_cknight":{"h":70,"an":{"attack":[[0,0,140,188,-48,-187],[141,0,174,160,-64,-160],[316,0,202,132,-110,-132],[519,0,166,149,-82,-148]],"walk":[[686,0,155,140,-61,-140],[842,0,154,156,-48,-167],[0,189,152,152,-45,-172],[153,189,158,140,-53,-152]]},"nm":"อัศวินสีชาด","k":0.5},"h_emage":{"h":70,"an":{"attack":[[0,0,122,164,-75,-164],[123,0,102,174,-82,-174],[226,0,171,110,-129,-109],[398,0,89,144,-69,-144]],"walk":[[488,0,87,141,-47,-140],[576,0,90,146,-46,-146],[667,0,91,148,-45,-148],[759,0,88,142,-47,-141]]},"nm":"จอมเวทเงาสะท้อน","k":0.5},"h_bows":{"h":70,"an":{"attack":[[0,0,98,149,-56,-149],[99,0,105,132,-55,-132],[205,0,103,145,-58,-144],[309,0,92,142,-50,-141]],"idle":[[402,0,81,140,-54,-140],[484,0,80,138,-53,-138],[565,0,80,134,-53,-133],[646,0,81,140,-54,-140]],"skill":[[728,0,105,129,-60,-128],[834,0,100,163,-56,-163],[0,164,129,136,-75,-135],[130,164,93,145,-55,-145]],"walk":[[224,164,83,135,-54,-135],[308,164,83,146,-55,-146],[392,164,80,141,-54,-141],[473,164,84,136,-54,-135]]},"nm":"ผู้พิทักษ์ธนูศิลา","k":0.5},"h_epriest":{"h":70,"an":{"attack":[[0,0,83,163,-32,-162],[84,0,86,162,-31,-161],[171,0,137,124,-78,-123],[309,0,95,141,-52,-140]],"walk":[[405,0,88,141,-36,-140],[494,0,85,148,-35,-148],[580,0,88,141,-37,-140],[669,0,85,143,-35,-142]]},"nm":"นักบวชหญิงเงาสะท้อน","k":0.5},"h_vigil":{"h":70,"an":{"attack":[[0,0,95,146,-38,-162],[96,0,93,149,-42,-169],[190,0,148,87,-91,-96],[339,0,86,134,-41,-148]],"idle":[[426,0,102,140,-50,-155],[529,0,117,135,-56,-150],[647,0,94,136,-47,-151],[742,0,117,136,-56,-151]],"skill":[[860,0,83,104,-42,-120],[0,150,84,139,-49,-156],[85,150,163,93,-106,-99],[249,150,84,135,-48,-141]],"walk":[[334,150,99,138,-52,-153],[434,150,116,125,-58,-141],[551,150,98,126,-48,-141],[650,150,117,126,-58,-141]]},"nm":"ผู้พิทักษ์เฝ้ายาม","k":0.5},"h_eassn":{"h":70,"an":{"attack":[[0,0,109,168,-33,-167],[110,0,120,159,-49,-158],[231,0,171,122,-86,-122],[403,0,113,144,-47,-143]],"walk":[[517,0,102,141,-35,-140],[620,0,97,150,-33,-149],[718,0,102,150,-33,-150],[821,0,106,142,-38,-141]]},"nm":"นักฆ่าเงาสะท้อน","k":0.5},"h_veil":{"h":70,"an":{"attack":[[0,0,112,174,-55,-174],[113,0,124,171,-65,-170],[238,0,165,138,-93,-138],[404,0,125,144,-69,-144]],"walk":[[530,0,123,140,-58,-139],[654,0,111,158,-50,-157],[766,0,121,149,-57,-149],[888,0,123,148,-60,-147]]},"nm":"นักฆ่าผ้าคลุม","k":0.5},"h_marau":{"h":70,"an":{"attack":[[0,0,113,106,-58,-106],[114,0,110,100,-56,-100],[225,0,166,109,-94,-108],[392,0,100,133,-49,-132]],"idle":[[493,0,102,141,-52,-140],[596,0,102,135,-52,-134],[699,0,102,132,-52,-132],[802,0,100,136,-51,-136]],"skill":[[903,0,97,97,-50,-97],[0,142,127,156,-70,-155],[128,142,180,109,-111,-109],[309,142,101,136,-51,-136]],"walk":[[411,142,113,133,-59,-132],[525,142,89,157,-41,-157],[615,142,113,141,-55,-140],[729,142,106,131,-54,-131]]},"nm":"โจรกรงเล็บเหล็ก","k":0.5},"h_tusk":{"h":70,"an":{"attack":[[0,0,141,190,-59,-190],[142,0,139,182,-71,-181],[282,0,168,141,-94,-141],[451,0,144,147,-77,-147]],"walk":[[596,0,143,141,-60,-140],[740,0,138,163,-57,-163],[879,0,139,163,-58,-163],[0,191,142,147,-59,-147]]},"nm":"นักรบงา","k":0.5},"h_swordl":{"h":70,"an":{"attack":[[0,0,101,150,-41,-150],[102,0,102,153,-62,-152],[205,0,185,117,-121,-117],[391,0,135,131,-111,-131]],"idle":[[527,0,103,140,-68,-140],[631,0,103,139,-68,-139],[735,0,105,140,-68,-139],[841,0,103,140,-68,-140]],"skill":[[0,154,144,116,-26,-116],[145,154,117,151,-56,-151],[263,154,180,120,-100,-119],[444,154,137,138,-95,-137]],"walk":[[582,154,102,126,-67,-125],[685,154,103,132,-68,-132],[789,154,102,137,-65,-137],[892,154,108,132,-69,-131]]},"nm":"นางดาบสีชาด","k":0.5},"h_mirror":{"h":70,"an":{"attack":[[0,0,124,154,-53,-153],[125,0,132,142,-71,-142],[258,0,199,108,-127,-107],[458,0,164,121,-112,-121]],"idle":[[623,0,121,140,-67,-140],[745,0,124,135,-68,-135],[870,0,124,135,-68,-135],[0,155,121,140,-67,-140]],"skill":[[122,155,147,105,-65,-105],[270,155,155,144,-94,-144],[426,155,201,110,-134,-110],[628,155,161,126,-116,-126]],"walk":[[790,155,131,123,-71,-123],[0,300,123,142,-66,-141],[124,300,131,129,-71,-128],[256,300,131,126,-71,-126]]},"nm":"อัศวินกระจก","k":0.5},"h_gale":{"h":70,"an":{"attack":[[0,0,129,150,-59,-149],[130,0,131,149,-69,-149],[262,0,210,108,-135,-108],[473,0,164,124,-132,-124]],"idle":[[638,0,113,140,-65,-140],[752,0,112,134,-65,-134],[865,0,115,137,-65,-136],[0,151,111,141,-64,-140]],"skill":[[112,151,132,127,-51,-127],[245,151,124,145,-69,-145],[370,151,188,110,-113,-110],[559,151,107,140,-68,-140]],"walk":[[667,151,116,131,-64,-131],[784,151,104,135,-62,-134],[889,151,118,140,-67,-140],[0,297,116,139,-65,-138]]},"nm":"อัศวินวายุ","k":0.5},"h_wrath":{"h":70,"an":{"attack":[[0,0,117,178,-63,-177],[118,0,127,165,-67,-164],[246,0,160,118,-107,-117],[407,0,146,138,-93,-138]],"idle":[[554,0,129,140,-76,-139],[684,0,132,135,-78,-135],[817,0,131,134,-78,-134],[0,179,131,141,-78,-140]],"skill":[[132,179,115,142,-59,-142],[248,179,114,177,-57,-177],[363,179,180,121,-120,-121],[544,179,139,138,-85,-138]],"walk":[[684,179,129,135,-76,-134],[814,179,130,139,-78,-138],[0,357,132,137,-78,-136],[133,357,132,132,-79,-132]]},"nm":"ผู้พิทักษ์โทสะ","k":0.5},"h_jade":{"h":70,"an":{"attack":[[0,0,119,147,-73,-154],[120,0,146,148,-106,-155],[267,0,184,117,-134,-139],[452,0,145,145,-129,-152]],"idle":[[598,0,114,140,-64,-147],[713,0,109,140,-64,-147],[823,0,117,139,-65,-146],[0,149,111,142,-64,-149]],"skill":[[112,149,118,123,-58,-129],[231,149,123,152,-76,-147],[355,149,195,112,-128,-126],[551,149,120,141,-90,-148]],"walk":[[672,149,115,144,-67,-151],[788,149,121,152,-67,-159],[0,302,135,145,-69,-152],[136,302,117,144,-66,-151]]},"nm":"จักรพรรดินีหยก","k":0.5},"h_vamp":{"h":70,"an":{"attack":[[0,0,168,208,-114,-219],[169,0,171,190,-135,-212],[341,0,167,110,-170,-121],[509,0,175,164,-149,-174]],"walk":[[685,0,174,140,-115,-150],[860,0,163,158,-110,-172],[0,209,156,188,-114,-206],[157,209,176,153,-114,-167]]},"nm":"แวมไพร์กำมะหยี่","k":0.5},"h_oath":{"h":70,"an":{"attack":[[0,0,82,179,-43,-178],[83,0,96,173,-57,-173],[180,0,154,121,-104,-121],[335,0,96,144,-68,-144]],"walk":[[432,0,86,141,-48,-140],[519,0,81,147,-44,-147],[601,0,85,143,-47,-142],[687,0,89,141,-50,-140]]},"nm":"อัศวินผู้ผิดคำสาบาน","k":0.5},"h_sage":{"h":70,"an":{"attack":[[0,0,159,167,-79,-184],[160,0,135,170,-61,-204],[296,0,201,161,-148,-161],[498,0,156,170,-98,-171]],"walk":[[655,0,175,140,-74,-157],[831,0,153,167,-69,-189],[0,171,155,184,-69,-209],[156,171,164,159,-68,-180]]},"nm":"ฤๅษีเมฆา","k":0.5}});
Object.assign(MSPR,{"g_novice":{"h":70,"an":{"idle":[[0,0,82,140,-42,-140],[83,0,82,140,-42,-140],[166,0,82,140,-42,-140],[249,0,82,139,-42,-139]],"walk":[[494,0,86,139,-43,-139],[0,0,82,140,-42,-140],[494,0,86,139,-43,-139],[0,0,82,140,-42,-140]],"attack":[[664,0,130,136,-78,-136],[795,0,128,135,-76,-135],[0,141,129,136,-78,-136],[130,141,128,136,-76,-136]],"skill":[[259,141,86,140,-47,-140],[346,141,86,139,-47,-139],[433,141,86,140,-47,-140],[520,141,86,140,-48,-140]]},"k":0.5}});
Object.assign(MSPR,{"g_knight":{"h":70,"an":{"idle":[[0,0,91,141,-40,-141],[92,0,91,140,-40,-140],[184,0,92,140,-40,-140],[277,0,92,140,-40,-140]],"walk":[[551,0,92,139,-40,-139],[0,0,91,141,-40,-141],[551,0,92,139,-40,-139],[0,0,91,141,-40,-141]],"attack":[[737,0,92,159,-38,-159],[830,0,119,127,-57,-127],[0,160,110,128,-51,-128],[111,160,120,120,-63,-120]],"skill":[[232,160,88,164,-36,-164],[321,160,88,164,-34,-164],[410,160,88,164,-33,-164],[499,160,88,164,-33,-164]]},"k":0.5}});
Object.assign(MSPR,{"g_sword":{"h":70,"an":{"idle":[[0,0,86,140,-57,-140],[87,0,86,140,-57,-140],[174,0,86,140,-57,-140],[261,0,87,140,-58,-140]],"walk":[[620,0,108,139,-68,-139],[0,0,86,140,-57,-140],[620,0,108,139,-68,-139],[0,0,86,140,-57,-140]],"attack":[[729,0,116,146,-67,-146],[846,0,145,133,-86,-133],[0,147,134,133,-82,-133],[135,147,122,133,-80,-133]],"skill":[[258,147,82,138,-42,-138],[341,147,111,139,-63,-139],[453,147,111,148,-61,-148],[565,147,112,152,-61,-152]]},"k":0.5}});
Object.assign(MSPR,{"g_mage":{"h":70,"an":{"idle":[[0,0,76,140,-45,-140],[77,0,76,140,-45,-140],[154,0,76,140,-45,-140],[231,0,76,140,-45,-140]],"walk":[[490,0,106,139,-55,-139],[0,0,76,140,-45,-140],[490,0,106,139,-55,-139],[0,0,76,140,-45,-140]],"attack":[[666,0,119,144,-65,-144],[786,0,133,122,-65,-122],[0,145,140,122,-69,-122],[141,145,139,118,-78,-118]],"skill":[[281,145,68,151,-35,-151],[350,145,68,151,-35,-151],[419,145,81,151,-48,-151],[501,145,73,151,-40,-151]]},"k":0.5}});
Object.assign(MSPR,{"g_wizard":{"h":70,"an":{"idle":[[57,0,72,140,-42,-140],[57,0,72,140,-42,-140],[130,0,73,140,-42,-140],[204,0,72,140,-42,-140]],"walk":[[435,0,100,139,-51,-139],[57,0,72,140,-42,-140],[435,0,100,139,-51,-139],[57,0,72,140,-42,-140]],"attack":[[636,0,128,136,-65,-136],[765,0,128,136,-62,-136],[894,0,128,136,-61,-136],[0,141,128,136,-65,-136]],"skill":[[129,141,145,156,-81,-156],[275,141,148,156,-78,-156],[424,141,148,156,-84,-156],[573,141,148,156,-80,-156]]},"k":0.5}});
Object.assign(MSPR,{"g_archer":{"h":70,"an":{"idle":[[0,0,104,140,-59,-140],[105,0,107,140,-58,-140],[213,0,107,140,-58,-140],[321,0,107,140,-58,-140]],"walk":[[429,0,70,141,-35,-141],[0,0,104,140,-59,-140],[429,0,70,141,-35,-141],[0,0,104,140,-59,-140]],"attack":[[707,0,107,149,-73,-149],[815,0,106,148,-73,-148],[0,150,105,149,-72,-149],[707,0,107,149,-73,-149]],"skill":[[171,150,116,152,-84,-152],[288,150,116,152,-84,-152],[405,150,116,152,-84,-152],[522,150,114,152,-82,-152]]},"k":0.5}});
Object.assign(MSPR,{"g_hunter":{"h":70,"an":{"idle":[[0,0,96,141,-54,-141],[97,0,97,140,-55,-140],[195,0,98,140,-55,-140],[294,0,96,140,-54,-140]],"walk":[[483,0,96,139,-54,-139],[0,0,96,141,-54,-141],[483,0,96,139,-54,-139],[0,0,96,141,-54,-141]],"attack":[[774,0,92,137,-62,-137],[867,0,108,148,-66,-148],[0,149,108,148,-66,-148],[109,149,103,148,-61,-148]],"skill":[[213,149,116,147,-69,-147],[330,149,116,147,-68,-147],[447,149,118,136,-68,-136],[566,149,126,136,-67,-136]]},"k":0.5}});
Object.assign(MSPR,{"g_acol":{"h":70,"an":{"idle":[[0,0,54,140,-28,-140],[55,0,54,140,-28,-140],[110,0,54,140,-28,-140],[165,0,54,140,-28,-140]],"walk":[[391,0,94,140,-39,-140],[0,0,54,140,-28,-140],[391,0,94,140,-39,-140],[0,0,54,140,-28,-140]],"attack":[[564,0,117,134,-34,-134],[682,0,122,128,-31,-128],[805,0,130,125,-40,-125],[0,141,111,125,-29,-125]],"skill":[[112,141,64,135,-38,-135],[177,141,64,135,-38,-135],[242,141,63,135,-38,-135],[306,141,64,135,-39,-135]]},"k":0.5}});
Object.assign(MSPR,{"g_priest":{"h":70,"an":{"idle":[[0,0,71,140,-46,-140],[72,0,71,141,-46,-141],[144,0,70,140,-45,-140],[215,0,71,140,-46,-140]],"walk":[[459,0,96,139,-49,-139],[0,0,71,140,-46,-140],[459,0,96,139,-49,-139],[0,0,71,140,-46,-140]],"attack":[[650,0,100,141,-67,-141],[751,0,118,122,-71,-122],[870,0,122,122,-70,-122],[0,142,121,114,-71,-114]],"skill":[[122,142,91,146,-56,-146],[214,142,93,146,-55,-146],[308,142,107,146,-55,-146],[416,142,109,146,-55,-146]]},"k":0.5}});
Object.assign(MSPR,{"g_thief":{"h":70,"an":{"idle":[[0,0,103,120,-52,-120],[104,0,102,120,-51,-120],[207,0,102,120,-51,-120],[310,0,93,121,-42,-121]],"walk":[[497,0,93,129,-40,-129],[0,0,103,120,-52,-120],[497,0,93,129,-40,-129],[0,0,103,120,-52,-120]],"attack":[[779,0,105,133,-47,-133],[885,0,135,132,-71,-132],[0,134,139,133,-75,-133],[140,134,100,133,-47,-133]],"skill":[[241,134,5,4,33,-4],[247,134,106,130,-19,-130],[354,134,110,130,-20,-130],[465,134,47,60,20,-60]]},"k":0.5}});
Object.assign(MSPR,{"g_assassin":{"h":70,"an":{"idle":[[0,0,87,120,-40,-120],[88,0,88,120,-40,-120],[177,0,87,120,-40,-120],[265,0,87,120,-40,-120]],"walk":[[353,0,89,123,-41,-123],[0,0,87,120,-40,-120],[353,0,89,123,-41,-123],[0,0,87,120,-40,-120]],"attack":[[711,0,100,126,-52,-126],[812,0,110,126,-64,-126],[0,127,136,126,-61,-126],[137,127,99,126,-52,-126]],"skill":[[237,127,127,122,-73,-122],[365,127,139,124,-74,-124],[505,127,137,120,-68,-120],[643,127,117,96,-49,-96]]},"k":0.5}});
Object.assign(MSPR,{"g_merch":{"h":70,"an":{"idle":[[0,0,80,140,-49,-140],[81,0,80,140,-49,-140],[162,0,80,140,-49,-140],[243,0,80,140,-49,-140]],"walk":[[489,0,89,139,-51,-139],[0,0,80,140,-49,-140],[489,0,89,139,-51,-139],[0,0,80,140,-49,-140]],"attack":[[659,0,84,139,-33,-139],[744,0,117,139,-64,-139],[862,0,124,136,-54,-136],[0,141,122,136,-70,-136]],"skill":[[123,141,88,140,-59,-140],[212,141,95,140,-63,-140],[308,141,91,140,-57,-140],[400,141,91,140,-58,-140]]},"k":0.5}});
Object.assign(MSPR,{"g_smith":{"h":70,"an":{"idle":[[0,0,66,140,-35,-140],[67,0,66,140,-35,-140],[134,0,66,140,-35,-140],[201,0,66,140,-35,-140]],"walk":[[424,0,79,139,-46,-139],[0,0,66,140,-35,-140],[424,0,79,139,-46,-139],[0,0,66,140,-35,-140]],"attack":[[584,0,81,146,-38,-146],[666,0,84,148,-36,-148],[751,0,88,125,-48,-125],[840,0,90,126,-51,-126]],"skill":[[0,149,112,129,-71,-129],[113,149,116,133,-74,-133],[230,149,92,137,-66,-137],[323,149,89,137,-61,-137]]},"k":0.5}});
Object.assign(MSPR,{"s_rose":{"h":75,"an":{"idle":[[0,0,115,150,-56,-150]],"walk":[[0,0,115,150,-56,-150]],"attack":[[0,0,115,150,-56,-150]]},"k":0.5},"s_vhunter":{"h":75,"an":{"idle":[[0,0,94,150,-63,-150]],"walk":[[0,0,94,150,-63,-150]],"attack":[[0,0,94,150,-63,-150]]},"k":0.5},"s_prince":{"h":75,"an":{"idle":[[0,0,104,150,-52,-150]],"walk":[[0,0,104,150,-52,-150]],"attack":[[0,0,104,150,-52,-150]]},"k":0.5},"s_pilgrim":{"h":75,"an":{"idle":[[0,0,95,150,-58,-150]],"walk":[[0,0,95,150,-58,-150]],"attack":[[0,0,95,150,-58,-150]]},"k":0.5},"s_pirate":{"h":75,"an":{"idle":[[0,0,70,150,-34,-150]],"walk":[[0,0,70,150,-34,-150]],"attack":[[0,0,70,150,-34,-150]]},"k":0.5},"s_ronin":{"h":75,"an":{"idle":[[0,0,82,150,-36,-150]],"walk":[[0,0,82,150,-36,-150]],"attack":[[0,0,82,150,-36,-150]]},"k":0.5},"s_alchemist":{"h":75,"an":{"idle":[[0,0,77,150,-42,-150]],"walk":[[0,0,77,150,-42,-150]],"attack":[[0,0,77,150,-42,-150]]},"k":0.5},"s_warlord":{"h":75,"an":{"idle":[[0,0,114,150,-54,-150]],"walk":[[0,0,114,150,-54,-150]],"attack":[[0,0,114,150,-54,-150]]},"k":0.5},"s_sunmage":{"h":75,"an":{"idle":[[0,0,117,150,-65,-150]],"walk":[[0,0,117,150,-65,-150]],"attack":[[0,0,117,150,-65,-150]]},"k":0.5},"s_shadowguard":{"h":75,"an":{"idle":[[0,0,93,150,-53,-150]],"walk":[[0,0,93,150,-53,-150]],"attack":[[0,0,93,150,-53,-150]]},"k":0.5},"s_dryad":{"h":75,"an":{"idle":[[0,0,124,150,-68,-150]],"walk":[[0,0,124,150,-68,-150]],"attack":[[0,0,124,150,-68,-150]]},"k":0.5},"s_boneking":{"h":75,"an":{"idle":[[0,0,114,150,-56,-150]],"walk":[[0,0,114,150,-56,-150]],"attack":[[0,0,114,150,-56,-150]]},"k":0.5}});
const HERO_H=62,JOBSPR={novice:'g_novice',sword:'g_sword',knight:'g_knight',mage:'g_mage',wizard:'g_wizard',archer:'g_archer',hunter:'g_hunter',acol:'g_acol',priest:'g_priest',thief:'g_thief',assassin:'g_assassin',merch:'g_merch',smith:'g_smith',duelist:'h_mirror',reaver:'h_cknight',sage:'h_sage',warlock:'h_emage',ranger:'h_bows',bard:'h_drift',monk:'h_eassn',exorcist:'h_vigil',rogue:'h_marau',ninja:'h_veil',alch:'xhexwitch',merc:'h_tusk',moonr:'h_oath',soulb:'h_jade',origin:'h_gale',arcan:'s_alchemist',gamb:'s_pirate',trackr:'s_vhunter'};
const LOOKS=['s_rose','s_vhunter','s_prince','s_ronin','s_warlord','s_shadowguard','s_boneking','s_sunmage','h_eknight','h_cknight','h_emage','h_sage','h_vigil','h_veil','h_swordl','h_mirror','h_gale','h_wrath','h_jade','h_vamp','h_oath','xhexwitch','xspearmaiden','xriftknight'];
const DYES={d_crim:[355,1.1,1],d_ember:[18,1.1,1.02],d_gold:[44,1,1.08],d_jade:[140,.9,1],d_teal:[180,.9,1],d_azure:[215,1,1],d_royal:[250,1,.95],d_violet:[285,1,1],d_rose:[325,.9,1.05],d_shadow:[0,.12,.62],d_silver:[0,.08,1.25]};
const DYC={};
function dyed(spr,id){const dy=DYES[id],im=MIMG[spr];if(!dy||!im||!im.complete||!im.naturalWidth)return null;const k=spr+'|'+id;if(DYC[k]!==undefined)return DYC[k];
 try{const c=mkC(im.naturalWidth,im.naturalHeight),g=c.getContext('2d');g.drawImage(im,0,0);const D=g.getImageData(0,0,c.width,c.height),a=D.data,[th,sm,vm]=dy;
  for(let i=0;i<a.length;i+=4){if(a[i+3]<10)continue;const r=a[i]/255,gg=a[i+1]/255,b=a[i+2]/255,mx=Math.max(r,gg,b),mn=Math.min(r,gg,b),d=mx-mn;if(mx<.08)continue;const sat=mx?d/mx:0;
   let h=0;if(d){h=mx===r?((gg-b)/d)%6:mx===gg?(b-r)/d+2:(r-gg)/d+4;h*=60;if(h<0)h+=360}
   const skin=h>=8&&h<=48&&sat<.62&&mx>.45,gold=h>=36&&h<=58&&sat>.45&&mx>.55;if(sat<.16||skin||gold)continue;
   let v=Math.min(1,mx*vm),ss=Math.min(1,sat*sm),hh=th;const C=v*ss,X=C*(1-Math.abs((hh/60)%2-1)),m0=v-C;let R,G,B;
   if(hh<60)[R,G,B]=[C,X,0];else if(hh<120)[R,G,B]=[X,C,0];else if(hh<180)[R,G,B]=[0,C,X];else if(hh<240)[R,G,B]=[0,X,C];else if(hh<300)[R,G,B]=[X,0,C];else[R,G,B]=[C,0,X];
   a[i]=(R+m0)*255;a[i+1]=(G+m0)*255;a[i+2]=(B+m0)*255}
  g.putImageData(D,0,0);DYC[k]=c;return c}catch(e){DYC[k]=null;return null}}
const HCUTE=['ears','slime','bloom'];
function famOf(){const id=P.wear&&P.wear.fam,k=id&&SKINS.find(x=>x.id===id);return k?k.spr:null}
function drawFam(x,y,face,spr,o){const Q=MSPR[spr];loadMon(spr);const im=MIMG[spr];if(!Q||!im||!im.complete||!im.naturalWidth)return;const f=o._fm||(o._fm={x,y});
 const tx=x-face*30,ty=y-60+Math.sin(gt*2.6)*4;{const q=1-Math.exp(-7*Math.max(0,Math.min(.1,RT.dt||.016)));f.x+=(tx-f.x)*q;f.y+=(ty-f.y)*q}const h=o._fh||(o._fh={});h.d={spr,ms:24/(Q.h||40)};h.x=f.x;h.y=f.y;h.mv=true;h.fx=face;h.ph=1;h.dead=false;h.hf=0;
 const a0=cx.globalAlpha;cx.globalAlpha=a0*.25;el(f.x,y-2,7,2.5,'#000');cx.globalAlpha=a0;drawMonSpr(h)}
function lookOf(){const id=P.wear&&P.wear.look,k=id&&SKINS.find(x=>x.id===id);return k?k.spr:null}
function pSpr(){return lookOf()||JOBSPR[P.job]||'h_drift'}
function gearGlow(){const w=P.eq.w;let c=null;if(w&&(w.r||0)>=7)c=(WC[w.id]&&WC[w.id][2])||'#bfe0ff';for(const k in P.eq){const e=P.eq[k];if(e&&IT[e.id].x){c=c||'#ffd36a'}}return c}
