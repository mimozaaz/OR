// ===== FISHING + COOKING + MOUNTS =====
const FBAND=[
 [['f_carp','ปลาตะเพียนเงิน',40,'#d8e0e8',0],['f_cat','ปลาดุกโคลน',50,'#7a6a4a',0],['f_gtil','ปลานิลทอง',400,'#f0c040',1],['f_moss','ปลาไหลมอสเรืองแสง',2500,'#7ae0a0',2]],
 [['f_sand','ปลาหมอทราย',120,'#d8b070',0],['f_crab','ปูก้ามแดง',140,'#e05a3a',0],['f_squid','หมึกเงา',900,'#6a5a9a',1],['f_coral','ปลาปะการังรุ้ง',6000,'#ff8ad8',2]],
 [['f_blind','ปลาผลึกตาบอด',260,'#b8d8f0',0],['f_ice','ปลาหิมะ',280,'#e8f4ff',0],['f_lant','ปลาตะเกียงใต้ดิน',1800,'#ffe07a',1],['f_frost','ฉลามน้ำแข็ง',12000,'#8ad0ff',2]],
 [['f_bone','ปลากระดูก',450,'#e8e0d0',0],['f_grave','ปลาไหลสุสาน',480,'#5a6a4a',0],['f_ghost','ปลาวิญญาณ',3500,'#c8d8ff',1],['f_moon','ปลาจันทร์ดำ',22000,'#5a4a8a',2]],
 [['f_ash','ปลาเถ้าถ่าน',700,'#8a7a7a',0],['f_cloud','ปลาเมฆ',750,'#f0f0ff',0],['f_flame','ปลาเพลิง',6000,'#ff7a2a',1],['f_star','ปลาดาวตก',40000,'#ffe8a0',2]]];
const FLEG={'ทุ่งหญ้าเอลดอร์':['fl_1','ราชาตะเพียนทุ่งทอง','#ffd36a'],'ป่ามอสวูด':['fl_2','งูน้ำมอสพันปี','#7ad87a'],'ทะเลทรายสนธยา':['fl_3','วาฬทรายสนธยา','#e0b070'],'ถ้ำผลึกลึก':['fl_4','ปลาผลึกราชินี','#b8e0ff'],'ปราสาทร้าง':['fl_5','ปลาคูเมืองต้องสาป','#b0a0c0'],'ปากปล่องอัคนี':['fl_6','ปลาราชันมังกร','#ff6a1a'],'ชายฝั่งคลื่นคราม':['fl_7','ฉลามคลื่นคราม','#4a9ad8'],'แดนหิมะนิรันดร์':['fl_8','วาฬน้ำแข็งนิรันดร์','#d8f0ff'],'สุสานไร้นาม':['fl_9','ปลาวิญญาณไร้นาม','#c0d0b0'],'แดนลอยฟ้า':['fl_10','ปลาเมฆสวรรค์','#f0f0ff'],'ห้วงอเวจี':['fl_11','อสูรห้วงลึก','#a04ad8'],'ป่าจันทราลับ':['fl_12','ปลาจันทราลับ','#b8a8ff']};
FBAND.forEach((B,bi)=>B.forEach(([id,n,p,mc,r])=>it(id,{n,t:'etc',p,mc,fish:r,band:bi})));
Object.entries(FLEG).forEach(([mn,[id,n,mc]],k)=>it(id,{n,t:'etc',p:60000+k*15000,mc,fish:3,map:mn}));
it('f_junk',{n:'รองเท้าบูทขึ้นสนิม',t:'etc',p:10,mc:'#7a6a5a',fish:-1});
it('f_bait',{n:'เหยื่อหนอนเรืองแสง',t:'etc',p:60,mc:'#e0a0c0',fish:-2});
const FOODS=[['d_grill','ปลาย่างเกลือ',[['f_carp',2],['f_cat',1]],{atk:15,hit:6},'#e8a060'],['d_curry','แกงปูก้ามแดง',[['f_crab',2],['f_sand',2]],{atkPct:5,crit:4},'#e05a3a'],['d_sashimi','ซาชิมิผลึก',[['f_blind',2],['f_ice',2]],{matkPct:6,int:4},'#b8d8f0'],['d_stew','สตูว์ปลาวิญญาณ',[['f_ghost',1],['f_bone',3]],{flee:15,agi:5},'#c8d8ff'],['d_feast','ปลาเพลิงย่างทั้งตัว',[['f_flame',1],['f_ash',3]],{atkPct:8,matkPct:8,hpPct:8},'#ff7a2a'],['d_royal','ซุปราชันย์แห่งสายน้ำ',[['LEG',1]],{str:5,agi:5,vit:5,int:5,dex:5,luk:5,hpPct:15},'#ffd36a']];
FOODS.forEach(([id,n,,b,mc])=>it(id,{n,t:'use',p:id==='d_royal'?50000:1500,mc,food:{b,dur:id==='d_royal'?1800:900}}));
const RODS=[{n:'คันไม้ไผ่',p:0,z:0,rm:1,bw:0},{n:'คันเหล็กกล้า',p:25000,z:.05,rm:1.25,bw:.25},{n:'คันมิธริล',p:150000,z:.1,rm:1.6,bw:.45},{n:'คันเทพสมุทร',p:600000,leg:3,z:.16,rm:2.2,bw:.6}];
const flv=()=>Math.min(20,1+Math.floor(Math.sqrt((P.fsx||0)/10)));
const fLegCnt=()=>Object.values(FLEG).filter(([id])=>(P.fbk||{})[id]).length;
TITLES.push({id:'t_fish1',n:'นักตกปลาสมัครเล่น',d:'ตกปลาได้ 100 ตัว',c:()=>(P.fcnt||0)>=100,b:{luk:3,dex:2}},{id:'t_fish2',n:'ราชันแห่งสายน้ำ',d:'ตกปลาในตำนานได้ 5 ชนิด',c:()=>fLegCnt()>=5,b:{luk:6,crit:3,hpPct:5}},{id:'t_rider',n:'นักขี่ผู้ช่ำชอง',d:'มีพาหนะ 3 ตัว',c:()=>(P.mounts||[]).length>=3,b:{agi:4,flee:5}});
// spots
{const _gn=genNodes;genNodes=function(M){_gn(M);fishEnd();if(M.town||M.tower||!M.mobs||!M.mobs.length)return;const G=RT.gnd,N=G?G.N:0,T=(x,y)=>G?G.T[cl(y/PX|0,0,N-1)*N+cl(x/PX|0,0,N-1)]:0;let n=0;
 const ok=(x,y)=>!blocked(x,y)&&!blocked(x+30,y)&&!blocked(x-30,y)&&M.portals.every(p=>Math.hypot(x-p.x,y-p.y)>160)&&RT.nodes.every(q=>Math.hypot(q.x-x,q.y-y)>120);
 for(let t=0;t<400&&n<3;t++){const x=R(80,M.sz-80),y=R(80,M.sz-80);if(!ok(x,y))continue;let w=0;for(let a=0;a<8&&!w;a++){const v=T(x+Math.cos(a*.785)*46,y+Math.sin(a*.785)*46);if(v===2||v===3)w=v}if(!w)continue;RT.nodes.push({nd:1,k:'F',x,y,rt:0,ph:R(0,6),lava:w===3});n++}
 for(let t=0;t<200&&n<3;t++){const x=R(80,M.sz-80),y=R(80,M.sz-80);if(!ok(x,y))continue;RT.nodes.push({nd:1,k:'F',x,y,rt:0,ph:R(0,6),lava:MAPS[P.map].n==='ปากปล่องอัคนี'});n++}}}
{const _dn=drawNode;drawNode=function(n){if(n.k!=='F')return _dn(n);const x=n.x,y=n.y,lv=n.lava,F=RT.fish&&RT.fish.n===n;
 el(x,y,26,10,lv?'#7a2a10':'#1e4a6a');el(x,y-1,23,8,lv?'#e0581a':'#3a7ab0');cx.globalAlpha=.5;el(x-6,y-3,7,2,lv?'#ffd070':'#bfe8ff');cx.globalAlpha=1;
 for(let k=0;k<2;k++){const q=((gt*.6+n.ph+k*.5)%1);cx.globalAlpha=(1-q)*.6;cx.strokeStyle=lv?'#ffb050':'#cfeeff';cx.lineWidth=1.5;cx.beginPath();cx.ellipse(x+(k?8:-5),y+(k?2:-1),3+q*10,1.2+q*4,0,0,7);cx.stroke()}cx.globalAlpha=1;
 if(!F&&Math.sin(gt*1.3+n.ph)>.3){cx.globalAlpha=.35;el(x+Math.sin(gt*.9+n.ph)*10,y+1,6,2,'#0a1a2a');cx.globalAlpha=1}
 if(!F&&!n.rt){const b=Math.sin(gt*3+n.ph);ptxt(x,y-20+b*2,'🎣','#fff','14px sans-serif')}
 if(F){const f=RT.fish,bob=f.st==='bite'?Math.sin(gt*30)*3+4:Math.sin(gt*3)*1.5,bx=x+(RT.face>0?-4:4),by=y-2+bob,hx=P.x+RT.face*14,hy=P.y-mntY()-34;
  cx.strokeStyle='rgba(240,240,240,.8)';cx.lineWidth=1;cx.beginPath();cx.moveTo(hx,hy);cx.quadraticCurveTo((hx+bx)/2,Math.max(hy,by)+10,bx,by-3);cx.stroke();
  cx.fillStyle='#e8453c';cx.fillRect(bx-2,by-5,4,3);cx.fillStyle='#fff';cx.fillRect(bx-2,by-2,4,2);
  if(f.st==='bite'){cx.globalAlpha=.6;el(bx,by+2,10+Math.sin(gt*20)*3,3,'#fff');cx.globalAlpha=1;ptxt(x,y-34,'!','#ffd36a','700 22px Kanit,sans-serif')}}}}
// minigame
function fTable(M){const lv=parseInt(M.lv)||1,b=Math.min(4,Math.floor(lv/20));return{B:FBAND[b],L:FLEG[M.n],lv}}
function fishUI(){let u=document.getElementById('fishui');if(u)return u;u=document.createElement('div');u.id='fishui';
 u.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:170px;width:300px;max-width:88vw;background:rgba(18,14,10,.93);border:1px solid #c9a24e;border-radius:14px;padding:10px 12px;z-index:60;color:#f0e6cc;font-family:Kanit,sans-serif;text-align:center;display:none;touch-action:manipulation;user-select:none;-webkit-user-select:none';
 u.innerHTML='<div id="fu_t" style="font-weight:600;font-size:15px;margin-bottom:6px">ตกปลา</div><div id="fu_bar" style="position:relative;height:22px;background:#2a2620;border-radius:11px;overflow:hidden;border:1px solid #5a4a2a"><div id="fu_z" style="position:absolute;top:0;bottom:0;background:rgba(90,208,106,.55);border-left:2px solid #7af08a;border-right:2px solid #7af08a"></div><div id="fu_c" style="position:absolute;top:-2px;bottom:-2px;width:5px;margin-left:-2px;background:#ffd36a;box-shadow:0 0 6px #ffd36a"></div></div><div id="fu_s" style="font-size:13px;margin:6px 0;min-height:18px;color:#d8d0bc"></div><div style="display:flex;gap:8px"><button id="fu_go" style="flex:3;padding:16px 4px;font-size:18px;font-weight:600;border-radius:10px;background:#3a5a2a;color:#fff;border:1px solid #7af08a">ดึง!</button><button id="fu_x" style="flex:1;padding:16px 4px;font-size:14px;border-radius:10px;background:#3a2a2a;color:#ddd;border:1px solid #6a4a4a">เลิก</button></div>';
 document.body.appendChild(u);u.querySelector('#fu_go').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();fishTap()});u.querySelector('#fu_x').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();fishEnd('เก็บเบ็ดแล้ว')});u.addEventListener('pointerdown',e=>e.stopPropagation());return u}
function fishStart(n){if(P.dead)return;if(!n.uses)n.uses=RI(3,5);if(P.auto){P.auto=false;try{hud()}catch(e){}msg('ปิดออโต้ระหว่างตกปลา','#bfe8ff')}
 RT.tg=RT.mv=RT.pend=null;RT.face=n.x<P.x?-1:1;const bait=P.fbait!==false&&cnt('f_bait')>0;if(bait)decId('f_bait');
 RT.fish={n,map:P.map,st:'wait',t:gt+R(1.6,5)*(bait?.6:1),t0:gt,bait,cur:0,dir:1,hit:0,miss:0};const u=fishUI();u.style.display='block';fishPaint()}
function fishEnd(s){const u=document.getElementById('fishui');if(u)u.style.display='none';if(s&&RT.fish)msg(s,'#bfe8ff');RT.fish=null}
function fishRoll(M){const T=fTable(M),rod=RODS[P.rod||0],m=(RT.wx&&(RT.wx.k==='rain'||RT.wx.k==='storm')?1.3:1)*rod.rm*(RT.fish.bait?1.6:1)*(1+flv()*.03),r=Math.random();
 if(r<.06)return{id:'f_junk',r:-1};if(r<.072)return{id:'CHEST',r:1};const q=Math.random();
 if(T.L&&q<.003*m)return{id:T.L[0],r:3};const pool=r2=>T.B.filter(f=>f[4]===r2);if(q<.028*m)return{id:pool(2)[0][0],r:2};if(q<.16*m)return{id:pool(1)[0][0],r:1};const c=pool(0);return{id:c[RI(0,c.length-1)][0],r:0}}
function fishPaint(){const f=RT.fish,u=document.getElementById('fishui');if(!f||!u)return;const $$=s=>u.querySelector(s);
 const tl={wait:'รอปลากินเบ็ด...',bite:'ปลากินเบ็ด! กดดึงเลย!',reel:'กดตอนเส้นเหลืองอยู่ในโซนเขียว'}[f.st];$$('#fu_t').textContent=tl;$$('#fu_t').style.color=f.st==='bite'?'#ffd36a':'#f0e6cc';
 const z=f.st==='reel'?f.zw:0;$$('#fu_z').style.left=(f.zx||0)*100+'%';$$('#fu_z').style.width=z*100+'%';$$('#fu_c').style.left=(f.st==='reel'?f.cur:0)*100+'%';$$('#fu_c').style.display=f.st==='reel'?'block':'none';
 $$('#fu_s').innerHTML=f.st==='reel'?`ดึงได้ ${'●'.repeat(f.hit)}${'○'.repeat(f.need-f.hit)} · พลาด ${'✕'.repeat(f.miss)}${'·'.repeat(3-f.miss)}${f.r>=2?' · <b style="color:#ffd36a">ตัวใหญ่!</b>':''}`:`ทักษะตกปลา Lv ${flv()} · ${RODS[P.rod||0].n}${f.bait?' · ใช้เหยื่อ':''}`;
 $$('#fu_go').style.background=f.st==='bite'?'#8a6a1a':'#3a5a2a'}
function fishTap(){const f=RT.fish;if(!f)return;
 if(f.st==='wait'){f.t=gt+R(1.2,3);txt(P.x,P.y-60,'ดึงเร็วไป','#aaa');fishPaint();return}
 if(f.st==='bite'){const c=fishRoll(MAPS[P.map]);f.c=c;f.r=Math.max(0,c.r);const rod=RODS[P.rod||0];f.st='reel';f.need=2+f.r;f.zw=cl(.27-f.r*.05+rod.z+flv()*.004,.08,.5);f.zx=R(0,1-f.zw);f.sp=.85+f.r*.35;f.cur=0;f.dir=1;fishPaint();return}
 if(f.st==='reel'){if(f.cur>=f.zx&&f.cur<=f.zx+f.zw){f.hit++;txt(P.x,P.y-60,'ดึง!','#7af08a');if(f.hit>=f.need)return fishCatch();f.zx=R(0,1-f.zw);f.sp*=1.08}else{f.miss++;txt(P.x,P.y-60,'พลาด','#f99');if(f.miss>=3){fishEnd();msg('สายขาด ปลาหลุดไปแล้ว...','#f99');return}}fishPaint()}}
function fishCatch(){const f=RT.fish,n=f.n,c=f.c,M=MAPS[P.map];
 if(c.id==='CHEST'){chest(P.x+RT.face*30,P.y,parseInt(M.lv)||1,1);ban('ตกได้หีบสมบัติ!')}
 else{const d=IT[c.id],cm=c.r<0?0:Math.round(R(15,45)*(1+c.r*.8)*(1+Math.random()*.6));addItem(c.id,1);P.fbk=P.fbk||{};const b=P.fbk[c.id]=P.fbk[c.id]||{n:0,m:0},nw=!b.n,rec=cm>b.m&&b.n>0;b.n++;b.m=Math.max(b.m,cm);if(c.r>=0)P.fcnt=(P.fcnt||0)+1;
  txt(P.x,P.y-74,'+'+d.n,d.mc,c.r>=2);msg('ตกได้ '+d.n+(cm?' ขนาด '+cm+' ซม.':'')+(nw?' · ใหม่ในสมุดปลา!':rec?' · ทำลายสถิติ!':''),c.r>=2?'#ffd36a':c.r===1?'#9fd0ff':'#d8f0ff');
  if(c.r===3){ban('ปลาในตำนาน! '+d.n);fx(P.x,P.y,120,d.mc,1.2);RT.shk=6}else if(c.r===2){ban('ได้ '+d.n+'!');fx(P.x,P.y,70,d.mc,.8)}
  const ol=flv();P.fsx=(P.fsx||0)+[1,2,6,15,50][c.r+1];if(flv()>ol){ban('ทักษะตกปลา Lv '+flv());msg('ทักษะตกปลาขึ้น: โซนเขียวกว้างขึ้น ปลาหายากมาบ่อยขึ้น','#ffd36a')}}
 burst(n.x,n.y-6,n.lava?'fire':'water',12);n.uses--;fishEnd();if(n.uses<=0){n.rt=gt+R(60,100);msg('ปลาแถวนี้หมดแล้ว ลองจุดอื่นหรือรอสักพัก','#aaa')}
 else if(!P.dead)RT.q.push({t:gt+.6,f:()=>{if(!RT.fish&&!RT.tg&&!RT.mv&&D(P,n)<60&&!n.rt&&P.map===MAPS.indexOf(M))fishStart(n)}})}
function fishTick(dt){if(RT.food&&RT.food.t<gt){RT.food=null;calc();msg('ฤทธิ์อาหารหมดแล้ว','#aaa')}
 const f=RT.fish;if(!f)return;if(P.dead||f.map!==P.map||RT.tg||RT.mv||RT.hitT>f.t0||D(P,f.n)>70)return fishEnd(RT.hitT>f.t0?'โดนโจมตี! เก็บเบ็ดก่อน':'เก็บเบ็ดแล้ว');RT.moving=false;
 if(f.st==='wait'&&gt>=f.t){f.st='bite';f.t=gt+1+RODS[P.rod||0].bw+flv()*.02;burst(f.n.x,f.n.y-4,f.n.lava?'fire':'water',6);fishPaint()}
 else if(f.st==='bite'&&gt>=f.t){f.st='wait';f.t=gt+R(2,5);txt(P.x,P.y-60,'ปลาหนีไปแล้ว','#aaa');fishPaint()}
 else if(f.st==='reel'){f.cur+=f.dir*f.sp*dt;if(f.cur>1){f.cur=1;f.dir=-1}if(f.cur<0){f.cur=0;f.dir=1}const u=document.getElementById('fishui');if(u)u.querySelector('#fu_c').style.left=f.cur*100+'%'}}
// mounts
const MOUNTS={wolf:{n:'หมาป่าเงา',m:'wolf',s:30,kc:150,z:25000,ms:.85},galeh:{n:'หมาป่าเนินทราย',m:'xdunewolf',s:40,kc:200,z:120000,ms:.8},bear:{n:'หมีน้ำแข็ง',m:'xfrostbear',s:42,kc:250,z:220000,ms:.52},drake:{n:'เดรคอัคนี',m:'drake',s:50,kc:300,z:400000,ms:.58,ox:.08,oy:.55},wyvern:{n:'ไวเวิร์นมิติ',m:'xriftwyvern',s:65,fish:'fl_6',z:1000000,ms:.9,nf:-1}};
const mntY=()=>{const o=P.mnt&&MOUNTS[P.mnt];return o&&!P.dead?Math.round((MSPR[o.m]?MSPR[o.m].h:50)*o.ms*(o.oy||.42)):0};
function drawMount(){const o=P.mnt&&MOUNTS[P.mnt];if(!o||P.dead)return;loadMon(o.m);const im=MIMG[o.m];if(!im||!im.complete||!im.naturalWidth||!MB[o.m])return;
 const m=RT.mo&&RT.mo.k===P.mnt?RT.mo:(RT.mo={k:P.mnt,ph:0,d:Object.assign({},MB[o.m],{ms:o.ms,boss:0,mini:0,spr:o.m})});m.x=P.x-(RT.face||1)*Math.round((MSPR[o.m]?MSPR[o.m].h:50)*o.ms*(o.ox!=null?o.ox:.5));m.y=P.y+2;m.mv=RT.moving;m.fx=-(RT.face||1)*(o.nf||1);try{drawMonSpr(m)}catch(e){}}
// food use
{const _u=useItem;useItem=function(i){const e=P.inv[i],d=e&&IT[e.id];if(d&&d.food&&!P.dead){RT.food={id:e.id,b:d.food.b,t:gt+d.food.dur};calc();dec(i);fx(P.x,P.y,50,d.mc,.6);msg('กิน'+d.n+': '+bonusTxt(d.food.b)+' '+Math.round(d.food.dur/60)+' นาที','#ffd36a');refresh();return}return _u(i)}}
{const _ig=itGlyph;itGlyph=function(id){const d=IT[id];if(d&&d.fish!=null)return d.fish===-2?['drop',d.mc]:['fish',d.mc];if(d&&d.food)return['heart',d.mc];return _ig(id)}}
{const _ub=updBots;updBots=function(dt,M){fishTick(dt);_ub(dt,M)}}
// windows
WIN.fish=()=>{const tb=['shop','cook','book'].includes(RT.tab)?RT.tab:'shop',rod=P.rod||0;let h=tabs([['shop','เบ็ด/เหยื่อ'],['cook','ทำอาหาร'],['book','สมุดปลา']],tb);
 if(tb==='shop'){h+=`<p class="sub">จุดตกปลา 🎣 มี 3 จุดในทุกแมพ แตะแล้วเดินไปตกได้เลย · ทักษะตกปลา Lv ${flv()} · ตกได้แล้ว ${P.fcnt||0} ตัว · ปลาแต่ละแมพไม่เหมือนกัน และทุกแมพมี <b style="color:#ffd36a">ปลาในตำนาน</b> 1 ชนิด</p><h4>คันเบ็ด (ตอนนี้: ${RODS[rod].n})</h4>`;
  h+=RODS.map((r,i)=>{const own=i<=rod,legOk=!r.leg||fLegCnt()>=r.leg;return row(r.n,i?`โซนเขียว +${Math.round(r.z*100)}% · โอกาสปลาหายาก ×${r.rm} · เวลากดตอนปลากิน +${r.bw} วิ`+(r.leg?` · ต้องเคยตกปลาในตำนาน ${r.leg} ชนิด (${fLegCnt()}/${r.leg})`:''):'คันเริ่มต้น',own?'<em>มีแล้ว</em>':i===rod+1?`<button data-a="frod" data-v="${i}" ${P.z>=r.p&&legOk?'':'disabled'}>${fmt(r.p)} z</button>`:'<em class="no">ซื้อขั้นก่อนหน้า</em>')}).join('');
  h+=`<h4>เหยื่อ (มี ${cnt('f_bait')})</h4>`+row(icI('f_bait')+'เหยื่อหนอนเรืองแสง','ใช้ 1 ชิ้นต่อการตก · ปลาหายาก ×1.6 · ปลากินไวขึ้น',`<button data-a="fbait" data-v="10">10<br>${fmt(600)}</button><button data-a="fbait" data-v="50">50<br>${fmt(3000)}</button>`)+`<button class="wide" data-a="fbt">${P.fbait!==false?'✓ ใช้เหยื่ออัตโนมัติ (แตะเพื่อปิด)':'✗ ไม่ใช้เหยื่อ (แตะเพื่อเปิด)'}</button>`}
 if(tb==='cook'){h+=`<p class="sub">กินแล้วได้บัฟ 15 นาที (ซุปราชันย์ 30 นาที) · มีผลได้ทีละ 1 จาน${RT.food&&RT.food.t>gt?` · ตอนนี้: <b>${IT[RT.food.id].n}</b> เหลือ ${Math.ceil((RT.food.t-gt)/60)} นาที`:''}</p>`;
  h+=FOODS.map(([id,n,ing,b],i)=>{const legs=Object.values(FLEG).map(x=>x[0]).filter(x=>cnt(x)>0),ok=ing.every(([k,q])=>k==='LEG'?legs.length>=q:cnt(k)>=q);return row(icI(id)+n+` <span class="lv">(มี ${cnt(id)})</span>`,bonusTxt(b)+'<br>'+ing.map(([k,q])=>k==='LEG'?`<span style="color:${legs.length?'#bfe8a0':'#f99'}">ปลาในตำนานชนิดใดก็ได้ ×${q}</span>`:`<span style="color:${cnt(k)>=q?'#bfe8a0':'#f99'}">${IT[k].n} ${cnt(k)}/${q}</span>`).join(' + '),`<button data-a="fcook" data-v="${i}" ${ok?'':'disabled'}>ทำ</button>`)}).join('')}
 if(tb==='book'){const all=[...FBAND.flat().map(f=>f[0]),...Object.values(FLEG).map(x=>x[0])],bk=P.fbk||{};h+=`<p class="sub">สะสมแล้ว ${all.filter(id=>bk[id]).length}/${all.length} ชนิด · ปลาในตำนาน ${fLegCnt()}/${Object.keys(FLEG).length}</p>`;
  const RN=['ธรรมดา','หายาก','หายากมาก','ตำนาน'],RC=['#d8d0bc','#9fd0ff','#d8a8ff','#ffd36a'];
  h+=all.map(id=>{const d=IT[id],b=bk[id],where=d.fish===3?d.map:['แมพ Lv 1-19','แมพ Lv 20-39','แมพ Lv 40-59','แมพ Lv 60-79','แมพ Lv 80+'][d.band];return b?row(icI(id)+`<span style="color:${RC[d.fish]}">${d.n}</span>`,`${RN[d.fish]} · ${where} · ตกได้ ${b.n} ตัว · ใหญ่สุด ${b.m} ซม.`,''):row('<span class="lock">???</span>',`${RN[d.fish]} · ${where}`,'')}).join('')}
 return['ชาวประมงเฒ่า · '+fmt(P.z)+' z',h]};
WIN.mount=()=>{const own=P.mounts||[];let h=`<p class="sub">ขี่แล้ววิ่งเร็วขึ้นตลอด (ตีและใช้สกิลได้ตามปกติ) · ปลดล็อกได้โดยล่ามอนชนิดนั้นให้ครบ แล้วจ่ายค่าฝึก</p>`;
 if(P.mnt)h+=`<button class="wide" data-a="mride" data-v="">ลงจาก${MOUNTS[P.mnt].n}</button>`;
 h+=Object.entries(MOUNTS).map(([k,o])=>{const has=own.includes(k),kc=(P.kc||{})[o.m]||0,req=o.fish?cnt(o.fish)>=1:kc>=o.kc,rq=o.fish?`ต้องมี ${IT[o.fish].n} 1 ตัว (${cnt(o.fish)}/1)`:`ล่า ${MB[o.m]?MB[o.m].n:o.m} ${Math.min(kc,o.kc)}/${o.kc} ตัว`;
  return row(o.n+` <span class="lv">ความเร็ว +${o.s}%</span>`,has?(P.mnt===k?'<b style="color:#7af08a">กำลังขี่</b>':'ฝึกแล้ว'):rq+` · ค่าฝึก ${fmt(o.z)} z`,has?(P.mnt===k?'':`<button data-a="mride" data-v="${k}">ขี่</button>`):`<button data-a="mbuy" data-v="${k}" ${req&&P.z>=o.z?'':'disabled'}>ฝึก</button>`)}).join('');
 return['คอกพาหนะ · '+fmt(P.z)+' z',h]};
{const _a=act;act=function(a,v){
 if(a==='frod'){const i=+v,r=RODS[i];if(!r||i!==(P.rod||0)+1||P.z<r.p||(r.leg&&fLegCnt()<r.leg))return;P.z-=r.p;P.rod=i;ban('ได้ '+r.n+'!');save();refresh();return}
 if(a==='fbait'){const q=+v,z=q*60;if(P.z<z)return msg('Zeny ไม่พอ','#f99');P.z-=z;addItem('f_bait',q);msg('ซื้อเหยื่อ '+q+' ชิ้น');refresh();return}
 if(a==='fbt'){P.fbait=P.fbait===false;refresh();return}
 if(a==='fcook'){const[id,n,ing]=FOODS[+v];for(const[k,q]of ing){if(k==='LEG'){const L=Object.values(FLEG).map(x=>x[0]).filter(x=>cnt(x)>0);if(L.length<q)return}else if(cnt(k)<q)return}
  for(const[k,q]of ing){if(k==='LEG'){const L=Object.values(FLEG).map(x=>x[0]).filter(x=>cnt(x)>0).sort((a,b)=>IT[a].p-IT[b].p);decId(L[0],1)}else decId(k,q)}addItem(id,1);msg('ทำ '+n+' สำเร็จ!','#ffd36a');save();refresh();return}
 if(a==='mbuy'){const o=MOUNTS[v];if(!o||(P.mounts||[]).includes(v))return;const kc=(P.kc||{})[o.m]||0;if(o.fish?cnt(o.fish)<1:kc<o.kc)return;if(P.z<o.z)return msg('Zeny ไม่พอ','#f99');P.z-=o.z;if(o.fish)decId(o.fish,1);(P.mounts=P.mounts||[]).push(v);P.mnt=v;loadMon(o.m);calc();ban('ได้พาหนะ '+o.n+'!');fx(P.x,P.y,70,'#ffd36a',.8);save();refresh();return}
 if(a==='mride'){P.mnt=v||null;if(v)loadMon(MOUNTS[v].m);calc();msg(v?'ขี่'+MOUNTS[v].n:'ลงจากพาหนะแล้ว','#bfe8ff');save();refresh();return}
 return _a(a,v)}}
NPC.push({n:'ชาวประมงเฒ่า',a:'fish',x:860,y:850,c:'#2a4a6a',h:'#d8d8d8'},{n:'คอกพาหนะ',a:'mount',x:120,y:880,c:'#6a4a2a',h:'#3a2a1a'});
NJ.fish='hunter';NJ.mount='knight';
if(P&&P.mnt)loadMon((MOUNTS[P.mnt]||{}).m);

