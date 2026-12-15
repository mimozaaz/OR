// ================= BOT LIFE =================
// Bots play for real on the current map: HP, monsters hit back, potions, death + resurrection,
// EXP from their own kills -> real level-ups, loot they walk over and pick up, kill-stealing
// the player's target, healers that heal/res, and bots walking in and out through portals.
// Needs 70-living-server.js (NXB.LS). IIFE so helper names stay local.
;(()=>{
const LS=()=>NXB.LS||{};
const say=(...a)=>{try{LS().say(...a)}catch(e){}};
const mem=b=>b&&b.rid!=null&&P.lsv?P.lsv.R[b.rid]:null;
const pk=a=>a[RI(0,a.length-1)];
const TM={god:2.4,vet:1.6,normal:1,newbie:.6,idle:1};
const TD={god:.75,vet:.85,normal:1,newbie:1.25,idle:1};
const HEALJ={acol:1,priest:1,exorcist:1,monk:1,bard:1};
const KSC={pk:.3,god:.16,farm:.05,trade:.03,newbie:.02,afk:0};
const need=lv=>Math.round(10+lv*.6);
const live=b=>!b.pm&&!b.ev&&b.mode!=='vend';
const tgt=b=>{const m=b._ks||b._as||b.tg;return m&&!m.dead&&!m.gone?m:null};
const onScr=(x,y)=>{const Z=RT.z||1,sx=(x-RT.cx)*Z,sy=(y-RT.cy)*Z;return sx>-40&&sx<W+40&&sy>-40&&sy<H+40};
function hpInit(b){const mh=Math.round((200+b.lv*b.lv*.55)*(TM[b.tier]||1));if(!b.lhp){b.mhp=mh;b.hp=mh;b.pot=b.tier==='newbie'?RI(2,5):b.tier==='god'?RI(30,60):RI(8,25);b.lhp=1;b.mhT=R(1,2)}else if(mh>b.mhp){b.hp+=mh-b.mhp;b.mhp=mh}}
function leave(b,why){const r=mem(b);RT.bots=RT.bots.filter(x=>x!==b);if(b.tg&&b.tg.bot===b)b.tg.bot=null;if(r){r.m=why==='town'?0:LS().fitMap?LS().fitMap(r.lv):0}}
function die(b){const r=mem(b);b.dead2=1;b.down=gt+9999;b.hp=0;if(b.tg&&b.tg.bot===b)b.tg.bot=null;b.tg=null;b._as=null;b._ks=null;b._lt=null;b._ex=null;if(b.mode==='idle'&&b._m)b.mode=b._m;b.resT=gt+R(25,45);
 if(onScr(b.x,b.y))txt(b.x,b.y-50,'ตาย!','#ff8a8a');if(r){r.dth=(r.dth||0)+1;if(Math.random()<.55)LS().q.push({at:gt+R(1,3),f:()=>say('w',r,pk(['ใครชุบหน่อย 🙏','ตายอีกแล้ว','มอนแมพนี้โหดจัด','ลืมกินยา 555','ใครอยู่ '+MAPS[P.map].n+' ชุบที']))})}}
function revive(b,by){b.dead2=0;b.down=0;b.hp=Math.round(b.mhp*.35);fx(b.x,b.y,50,'#fff6c0',.7);if(onScr(b.x,b.y))txt(b.x,b.y-60,'ฟื้น!','#fff6a0');const r=mem(b);if(r&&by)LS().q.push({at:gt+1.5,f:()=>say('w',r,'ขอบคุณ @'+by+' 🙏')})}
// ---------- kill credit (bot kills are detected by diffing alive mobs each frame) ----------
const AL=new Set();
function credit(m){let best=null,bd=260;for(const b of RT.bots){if(!live(b)||b.dead2)continue;const d=Math.hypot(b.x-m.x,b.y-m.y),mine=b.tg===m||b._as===m||b._ks===m;if(mine&&d<bd+80){best=b;break}if(d<Math.min(bd,150)){bd=d;best=b}}if(!best)return;
 const b=best,r=mem(b);if(!r)return;const df=r.lv-m.lv,f=cl(1-df*.08,.1,1.5),e=(m.d.boss?25:m.d.mini?6:1)*f;r.xp=(r.xp||0)+e;r.kc=(r.kc||0)+1;
 let up=0;while(r.lv<150&&r.xp>=need(r.lv)){r.xp-=need(r.lv);r.lv++;up++}
 if(up){b.lv=r.lv;fx(b.x,b.y,70,'#ffd36a',.8);if(onScr(b.x,b.y))txt(b.x,b.y-74,'LEVEL UP!','#ffd36a',1);
  if(r.rv!=null||Math.random()<.35)LS().q.push({at:gt+R(.5,2),f:()=>say(r.rv!=null?'r':'w',r,pk(['เวลอัป '+r.lv+' แล้ว','ขึ้น '+r.lv+' 🎉','Lv'+r.lv+' ละ','อีกนิดเดียวก็ '+(r.lv+1)]))});
  if(r.rv!=null&&r.lv>PL()&&!(r.ovt>gt)){r.ovt=gt+600;say('s',null,`🏁 ${r.n} เวลแซงคุณแล้ว (Lv ${r.lv})`);ban('🏁 '+r.n+' เวลแซงคุณแล้ว!')}}
 // loot: the bot walks over and picks up what drops
 const ds=(m.d.drops||[]).map(x=>Array.isArray(x)?x[0]:x).filter(id=>IT[id]&&id!=='zeny');let id=null;
 if(IT['c_'+m.d.id]&&Math.random()<(m.d.boss||m.d.mini?.08:.005))id='c_'+m.d.id;else if(ds.length&&Math.random()<.08)id=pk(ds);
 if(id){dropLoot(id,m.x,m.y);const l=RT.loot[RT.loot.length-1];l.b=gt+4;l.own=b;if(!b._as&&!b._ks){b._lt=l;if(b.mode==='fight'){b._m=b.mode;b.mode='idle'}}}}
// ---------- per-frame bot life ----------
let hT=0,flowT=R(20,35);
function life(dt){if(!P||!P.lsv||P.map==null)return;const M=MAPS[P.map];
 // kill detection
 for(const m of RT.mobs){if(m.pkk||m.wb||m.inv)continue;if(m.dead||m.gone){if(AL.has(m)){AL.delete(m);if(!m._pk)credit(m)}}else{m._pk=0;AL.add(m)}}
 if(AL.size>600)AL.clear();
 for(const b of [...RT.bots]){if(!live(b))continue;hpInit(b);const r=mem(b);
  if(b.dead2){if(gt>b.resT){leave(b,'town');if(r&&Math.random()<.4)say('w',r,pk(['กลับเซฟละ','เสีย EXP อีกแล้ว','ไม่มีใครชุบเลย TT']))}continue}
  if(b.down>gt)continue;
  // walking out through a portal
  if(b._ex){step(b,b._ex.x,b._ex.y,130*dt);b.mv=true;if(Math.hypot(b._ex.x-b.x,b._ex.y-b.y)<30){fx(b.x,b.y,40,'#9ad8ff',.5);leave(b,'map')}continue}
  // picking up loot
  if(b._lt){const l=b._lt;if(l.got||!RT.loot.includes(l)){b._lt=null;if(b.mode==='idle'&&b._m)b.mode=b._m}else{step(b,l.x,l.y,150*dt);b.mv=true;if(Math.hypot(l.x-b.x,l.y-b.y)<16){l.got=1;b._lt=null;if(b.mode==='idle'&&b._m)b.mode=b._m;const t=IT[l.id];
    if(r&&t&&t.t==='card'){say('s',null,`📢 ${r.n} ได้ ${t.n}!`);LS().q.push({at:gt+R(1,3),f:()=>say('w',r,pk(['ได้การ์ดแล้วโว้ยยย','การ์ดมาาาา 🎉','ฟาร์มมา 3 วันเพิ่งได้']))})}else if(r&&Math.random()<.05)say('w',r,'ได้ '+(t?t.n:'ของ')+' 😎')}}continue}
  // kill-steal the player's target
  if(b._ks){const m=b._ks;if(m.dead||m.gone||Math.hypot(m.x-b.x,m.y-b.y)>600){b._ks=null;b.mode=b._m||'fight';continue}
   const d=Math.hypot(m.x-b.x,m.y-b.y);if(d>m.r+30){step(b,m.x,m.y,(b.tier==='god'?185:150)*dt);b.mv=true}else{b.fx=m.x<b.x?-1:1;b.cd-=dt;if(b.cd<=0){b.cd=b.tier==='god'?R(.35,.55):R(.6,1);b.sw=gt;b.hc=(b.hc||0)+1;
    const dm=Math.max(1,Math.round(botPow(b)*R(.85,1.15)*(b.hc%4===0?2:1)-m.def*.5));if(b.hc%4===0&&NXB.BSK&&window.__T){fx(m.x,m.y,60,(b.skin&&b.skin.aura)||'#ffd36a',.5)}m.hp-=dm;m.hf=gt+.1;txt(m.x,m.y-28*m.d.sz-6,dm,b.tier==='god'?'#ffd36a':'#cfe0ff',b.tier==='god');
    if(m.hp<=0){m.dead=true;m.rt=R(6,11);m.dieT=gt;m.st={};m.bot=null;if(RT.tg===m){RT.tg=null;RT.pend=null}txt(m.x,m.y-50,'โดนแย่ง!','#ff8a8a',1);if(r){r.ks=(r.ks||0)+1;if(Math.random()<.6)LS().q.push({at:gt+R(.5,2),f:()=>say('w',r,pk(['ขอบใจที่ตีให้ 555','ช้าไปนะ '+P.name,'KS นิดนึงนะ','ตัวนี้ของข้า','อ้าว ตีอยู่เหรอ']))})}b._ks=null;b.mode=b._m||'fight'}}}}
  else if(b.mode==='fight'&&!b._as&&RT.tg&&!RT.tg.dead&&!RT.tg.gone&&!RT.tg.d.boss&&!RT.tg.d.mini&&!RT.tg.pkk&&gt>(b.ksT||0)&&r){b.ksT=gt+R(3,6);const m=RT.tg;
   if(Math.hypot(m.x-b.x,m.y-b.y)<340&&m.hp<m.mhp&&Math.random()<(r.rv!=null?.35:KSC[r.p]||.03)*(P.lsv.gd>=0&&r.g===P.lsv.gd?.2:1)){b._ks=m;b._m=b.mode;b.mode='idle';if(b.tg&&b.tg.bot===b)b.tg.bot=null;b.tg=null}}
  // monsters hit back
  const m=tgt(b);if(m&&Math.hypot(m.x-b.x,m.y-b.y)<m.r+50){b.mhT-=dt;if(b.mhT<=0){b.mhT=R(1,1.5)*(m.d.boss?.8:1);const dm=Math.max(1,Math.round(m.atk*R(.6,1.05)*(m.d.boss?1.4:m.d.mini?1.15:1)*(TD[b.tier]||1)));b.hp-=dm;b.hf=gt+.1;if(onScr(b.x,b.y)&&Math.random()<.6)txt(b.x+R(-8,8),b.y-44,dm,'#ff9a8a');if(b.hp<=0){die(b);continue}}}
  else {b.hp=Math.min(b.mhp,b.hp+b.mhp*.012*dt);b.mhT=Math.min(b.mhT,R(.3,.7))}
  // potions / retreat
  if(b.hp<b.mhp*.4&&b.pot>0&&gt>(b.potT||0)){b.pot--;b.potT=gt+1.2;b.hp=Math.min(b.mhp,b.hp+b.mhp*.35);if(onScr(b.x,b.y)){txt(b.x,b.y-58,'+ยา','#7ae8a0');fx(b.x,b.y,26,'#e8453c',.35)}}
  if(b.pot<=0&&b.hp<b.mhp*.3&&!M.town){fx(b.x,b.y,50,'#9ad8ff',.6);if(onScr(b.x,b.y))txt(b.x,b.y-60,'วาร์ปกลับ!','#9ad8ff');if(r)say('w',r,pk(['ยาหมด กลับเมืองก่อน','ใครขายยาบ้าง','หนีก่อน เลือดจะหมด']));leave(b,'town');continue}}
 // healers heal / resurrect other bots (and sometimes the player)
 if((hT-=dt)<=0){hT=1.5;for(const h of RT.bots){if(!live(h)||h.dead2||h.down>gt||!HEALJ[h.j])continue;if(gt<(h.hlT||0))continue;
   const dd=RT.bots.find(x=>x!==h&&live(x)&&x.dead2&&Math.hypot(x.x-h.x,x.y-h.y)<320);
   if(dd){h.hlT=gt+R(5,9);fx(dd.x,dd.y,40,'#fff6c0',.6);if(onScr(h.x,h.y))txt(h.x,h.y-70,'รีเซอเร็คชั่น!','#fff6a0',1);revive(dd,h.n);continue}
   const lo=RT.bots.find(x=>x!==h&&live(x)&&!x.dead2&&x.mhp&&x.hp<x.mhp*.55&&Math.hypot(x.x-h.x,x.y-h.y)<260);
   if(lo){h.hlT=gt+R(3,5);lo.hp=Math.min(lo.mhp,lo.hp+lo.mhp*.3);fx(lo.x,lo.y,30,'#7ae8a0',.5);if(onScr(lo.x,lo.y))txt(lo.x,lo.y-58,'ฮีล!','#7ae8a0');continue}
   const r=mem(h);if(!P.dead&&S&&P.hp<S.maxhp*.5&&Math.hypot(P.x-h.x,P.y-h.y)<240&&(!r||r.rel>=0)&&Math.random()<.5){h.hlT=gt+R(10,18);const a=Math.round(S.maxhp*.2);P.hp=Math.min(S.maxhp,P.hp+a);fx(P.x,P.y,34,'#7ae8a0',.6);txt(P.x,P.y-62,'+'+fmt(a)+' ฮีลจาก '+h.n,'#7ae8a0');if(r){r.rel+=2;if(Math.random()<.4)say('w',r,pk(['ฮีลให้นะ','ระวังเลือดหน่อย','ฟรีๆ ไม่ต้องขอบใจ']))}}}}
 // people come and go through portals
 if((flowT-=dt)<=0){flowT=R(18,40);const ports=(M.portals||[]).filter(p=>p.x!=null);if(ports.length&&P.lsv&&LS().spawnOne){
   const out=RT.bots.filter(b=>live(b)&&!b.dead2&&!b._ks&&!b._as&&!b._lt&&!b._ex&&b.mode!=='idle');
   if(out.length>4&&Math.random()<.6){const b=pk(out);let pp=ports[0],bd=1e9;for(const p of ports){const d=Math.hypot(p.x-b.x,p.y-b.y);if(d<bd){bd=d;pp=p}}b._ex={x:pp.x,y:pp.y};if(b.tg&&b.tg.bot===b)b.tg.bot=null;b.tg=null;const r=mem(b);if(r&&Math.random()<.3)say('w',r,pk(['ไปแมพอื่นละ','ไปละ บาย','ย้ายไป '+MAPS[LS().fitMap(r.lv)].n]))}
   const lo=(LS().fields?LS().fields():[]).find(f=>f.i===P.map),here=new Set(RT.bots.map(b=>b.rid));
   const C=P.lsv.R.filter((r,i)=>r.on&&!here.has(i)&&(M.town?(r.p==='trade'||r.p==='afk'||Math.random()<.1):lo&&r.lv>=lo.a-3&&r.lv<=lo.b+12));
   const nIn=RT.bots.filter(b=>live(b)&&!b.dead2).length;
   if(C.length&&nIn<(M.town?16:11)){const r=pk(C),p=pk(ports),b=LS().spawnOne(r,p.x+R(-20,20),p.y+R(-20,20));if(b){r.m=P.map;b.tx=cl(p.x+R(-260,260),80,M.sz-80);b.ty=cl(p.y+R(-260,260),M.town?430:80,M.sz-80);b.wt=R(3,6);fx(b.x,b.y,40,'#9ad8ff',.5);if(Math.random()<.25)LS().q.push({at:gt+2,f:()=>say('w',r,pk(['มาถึงละ','แมพนี้คนเยอะจัง','ใครอยู่แมพนี้บ้าง']))})}}}}}
LS().life=life;
mw('kill',function(next,m){try{m._pk=1}catch(e){}return next(m)});
mw('updBots',function(next,dt,...a){const res=next(dt,...a);try{life(dt)}catch(e){console.error(e)}return res});
mw('enterMap',function(next,...a){AL.clear();return next(...a)});
// HP bars for bots in a fight, and a marker for dead bots
mw('drawFun',function(next,...a){const res=next(...a);try{const Z=RT.z||1;for(const b of RT.bots){if(!live(b)||!b.mhp)continue;const x=(b.x-RT.cx)*Z,y=(b.y-RT.cy)*Z;if(x<-30||x>W+30||y<0||y>H)continue;
  if(b.dead2){cx.font='600 11px Kanit,sans-serif';cx.textAlign='center';cx.fillStyle='#ffb0a0';cx.strokeStyle='rgba(0,0,0,.8)';cx.lineWidth=3;cx.strokeText('💀 ตาย',x,y-30*Z);cx.fillText('💀 ตาย',x,y-30*Z);continue}
  if(b.hp<b.mhp){const w=32*Z/1.5;cx.fillStyle='rgba(0,0,0,.7)';cx.fillRect(x-w/2-1,y+22*Z-1,w+2,5);cx.fillStyle=b.hp<b.mhp*.3?'#e8453c':'#5ad06a';cx.fillRect(x-w/2,y+22*Z,w*Math.max(0,b.hp/b.mhp),3)}}}catch(e){}return res});
})();
