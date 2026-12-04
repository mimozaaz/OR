// ================= LOOT / BOTS / STORY / AMBIENT =================
function dropLoot(id,x,y,amt){const a=R(0,6.28),s=R(25,65);RT.loot.push({id,amt,x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.6,z:0,vz:R(150,210),b:gt})}
function nearLoot(max){let b=null,bd=max;for(const l of RT.loot){if(l.unr||!bagFits(l.id))continue;const d=Math.hypot(l.x-P.x,l.y-P.y);if(d<bd){bd=d;b=l}}return b}
function updLoot(dt){for(const l of RT.loot){if(l.vz!=null){l.vz-=560*dt;l.z+=l.vz*dt;l.x+=l.vx*dt;l.y+=l.vy*dt;if(l.z<=0){l.z=0;l.vz=null;if(blocked(l.x,l.y)){for(let r=6;r<120;r+=6){let ok=0;for(let k=0;k<12;k++){const a=k*.5236,nx=l.x+Math.cos(a)*r,ny=l.y+Math.sin(a)*r;if(!blocked(nx,ny)){l.x=nx;l.y=ny;ok=1;break}}if(ok)break}}}}
 if(P.dead||gt-l.b<.6)continue;const d=Math.hypot(l.x-P.x,l.y-P.y);if(d<80&&!bagFits(l.id)){if(gt-(RT.bagFullT||-9)>6){RT.bagFullT=gt;msg('กระเป๋าเต็ม ('+bagMax()+' ช่อง) · ขายของหรือขยายช่องก่อนนะ','#ff9a7a')}continue}if(d<80){step(l,P.x,P.y,340*dt);if(d<18){l.got=1;const t=IT[l.id];if(l.id==='zeny'){const q=pet(),a=Math.round((l.amt||1)*(q&&(q.sk==='greed'||q.sk2==='greed')?1.25:1));P.z+=a;dailyHit('zeny',a);txt(P.x,P.y-62,'+'+fmt(a)+' z','#ffd36a');continue}addItem(l.id,1,t.t==='eq'?(l.boost||.001):0);if(t.t==='eq'){const ne=P.inv[P.inv.length-1];if(ne.q)txt(P.x,P.y-74,QN[ne.q]+'!',QC[ne.q]);if(ne.q>=3){ban('ได้ของ'+QN[ne.q]+'! '+itemName(ne));fx(P.x,P.y,60,QC[ne.q],.7)}}msg('ได้รับ '+(t.t==='eq'?itemName(P.inv[P.inv.length-1]):t.n),t.t==='card'?'#ff9af0':t.t==='eq'?'#ffd36a':'#d8f0ff');if(t.t==='card'){P.ce[l.id]=1;ban('ได้ '+t.n+'!');fx(P.x,P.y,60,'#ff9af0',.8)}}}}
 RT.loot=RT.loot.filter(l=>!l.got&&gt-l.b<150)}
function genStock(){const k=RI(0,4),L=[],pick=a=>a[RI(0,a.length-1)];let sign='';
 if(k===0){const c=Object.keys(IT).filter(id=>IT[id].t==='card');for(let i=RI(2,4);i>0;i--){const id=pick(c),d=MB[id.slice(2)];L.push({id,p:Math.round((6000+d.lv*900)*(d.boss?6:1)*R(.9,1.4))})}sign='การ์ดหายาก!'}
 if(k===1){const e=Object.keys(IT).filter(id=>IT[id].t==='eq'&&!IT[id].x&&!IT[id].gen);for(let i=RI(3,5);i>0;i--){const id=pick(e),r=Math.random()<.45?RI(1,7):0;L.push({id,r,p:Math.round(IT[id].p*R(.8,1.3)*(1+r*.6))})}sign='อาวุธ/ชุด ตีบวกแล้ว'}
 if(k===2){['ypot','wpot','bpot','gpot','fly','wing'].forEach(id=>L.push({id,q:RI(5,20),p:Math.round(IT[id].p*R(.7,.95))}));sign='ยาถูกกว่าร้าน'}
 if(k===3){['ore','ore2','cfire','cwater','cwind','cearth'].forEach(id=>L.push({id,q:RI(1,5),p:Math.round(IT[id].p*R(.85,1.1))}));sign='แร่ + หินแปรธาตุ'}
 if(k===4){const e=Object.keys(IT).filter(id=>IT[id].x&&!IT[id].gen&&id!=='oriwing');for(let i=RI(1,2);i>0;i--){const id=pick(e);L.push({id,p:Math.round(IT[id].p*R(2.5,4))})}sign='ของดรอป MVP'}
 return{L,sign}}
function genBots(i){const M=MAPS[i],B=[],nm=[...BOTN].sort(()=>Math.random()-.5),J=Object.keys(JOBS),J1=J.slice(1,7),J2=J.slice(7).filter(k=>JOBS[k].t===2);
 const base=i?(parseInt(M.lv)||Math.max(1,PL())):1,n=i===0?12:5,spots=[[260,450],[740,450],[360,650],[640,650],[280,820],[720,820]],bodies=SKINS.filter(s=>s.k==='body'),hats=SKINS.filter(s=>s.k==='hat'),auras=SKINS.filter(s=>s.k==='aura');
 for(let k=0;k<n;k++){const r=Math.random(),tier=i===0&&k<6?'normal':r<.07?'god':r<.2?'vet':r<.32?'idle':r<(i<=2?.62:.45)?'newbie':'normal';
  const pool=tier==='god'||tier==='vet'||i>=4?J2:i>=2?J1.concat(J2):J1,j=tier==='newbie'?'novice':pool[RI(0,pool.length-1)];
  const b={n:nm[k],j,tier,lv:tier==='god'?RI(92,99):tier==='vet'?RI(70,91):tier==='newbie'?RI(1,12):cl(base+RI(0,14),1,99),h:HAIR[RI(0,5)],x:R(100,M.sz-100),y:i===0?R(430,900):R(100,M.sz-100),mode:i===0?(k<6?'vend':tier==='idle'?'idle':'walk'):tier==='idle'?'idle':'fight',cd:R(0,1),wt:R(0,3),fx:Math.random()<.5?-1:1,emT:R(4,20),hc:0};
  if(tier==='god'||tier==='vet')b.skin={body:bodies[RI(0,bodies.length-1)].c,hat:hats[RI(0,hats.length-1)],aura:auras[RI(0,auras.length-1)].c,cape:'#16161e'};
  if(b.mode==='vend'){[b.x,b.y]=spots[k];const st=genStock();b.shop=st.L;b.sign=st.sign}B.push(b)}return B}
function botPow(b){return(b.lv*4+b.lv**1.5*.6)*({god:3.2,vet:2.2,newbie:.45}[b.tier]||1)}
function mkEvBot(x,y){const nm=BOTN[RI(0,BOTN.length-1)],J=Object.keys(JOBS).filter(k=>JOBS[k].t===2),bodies=SKINS.filter(s=>s.k==='body'),hats=SKINS.filter(s=>s.k==='hat'),auras=SKINS.filter(s=>s.k==='aura');
 return{n:nm,j:J[RI(0,J.length-1)],tier:Math.random()<.35?'god':'vet',lv:RI(78,99),h:HAIR[RI(0,5)],x,y,mode:'fight',cd:R(0,1),wt:R(0,3),fx:1,emT:R(4,20),hc:0,ev:1,skin:{body:bodies[RI(0,bodies.length-1)].c,hat:hats[RI(0,hats.length-1)],aura:auras[RI(0,auras.length-1)].c,cape:'#16161e'}}}
function updBots_core(dt,M){for(const b of RT.bots){b.emT-=dt;if(b.emT<=0){b.emT=R(8,25);const E=b.tier==='newbie'?['?','!','…']:b.mode==='idle'?['zZ','…']:['!','♪','…','♥','?'];b.emo=E[RI(0,E.length-1)];b.emE=gt+2.2}
 b.mv=false;if(b.pm){updParty(b,dt,M);continue}if(b.mode==='vend'||b.mode==='idle')continue;
 if(b.down){if(gt<b.down)continue;b.down=0;b.x=R(100,M.sz-100);b.y=R(100,M.sz-100);b.tg=null}
 if(b.mode==='fight'){const g=b.tier==='god'||b.tier==='vet',nb=b.tier==='newbie';
  if(b.ev&&RT.wev&&RT.wev.m&&!RT.wev.m.dead)b.tg=RT.wev.m;
  if(b.tg&&!b.tg.wb&&(b.tg.dead||b.tg.agg||b.tg===RT.tg)){if(b.tg.bot===b)b.tg.bot=null;b.tg=null}
  if(!b.tg&&!(nb&&Math.random()<.5*dt)){let best=null,bd=g?500:380;for(const m of RT.mobs){if(m.dead||m.d.boss||m.agg||m===RT.tg||(m.bot&&m.bot!==b))continue;const d=Math.hypot(m.x-b.x,m.y-b.y);if(d<bd){bd=d;best=m}}if(best){b.tg=best;best.bot=b}}
  if(b.tg){const m=b.tg,d=Math.hypot(m.x-b.x,m.y-b.y);if(d>m.r+30){step(b,m.x,m.y,(g?170:nb?85:130)*dt);b.mv=true}else{b.fx=m.x<b.x?-1:1;b.cd-=dt;if(b.cd<=0){b.cd=b.tier==='god'?R(.35,.55):g?R(.5,.8):nb?R(1.2,1.8):R(.8,1.3);b.sw=gt;b.hc++;
   const pw=botPow(b),hit=x=>{let dm=Math.max(1,Math.round(pw*R(.85,1.15)-x.def*.5));if(x.wb){dm=Math.round(dm*.06);if(RT.wev)RT.wev.bd+=dm}if(RT.wev){b.wd=(b.wd||0)+dm;if(x.inv)RT.wev.bd+=dm}if(b.tier==='god'&&!x.wb&&Math.random()<.3)dm=Math.round(dm*1.8);x.hp-=dm;x.hf=gt+.1;txt(x.x,x.y-28*x.d.sz-6,dm,g?'#ffd36a':'#b8c0d0',g);if(x.hp<=0){x.dead=true;x.rt=R(6,11);x.dieT=gt;x.bot=null;if(RT.tg===x)RT.tg=null}};
   if(g&&!m.wb&&b.hc%(b.tier==='god'?3:4)===0){fx(m.x,m.y,90,b.skin.aura,.5);for(const x of RT.mobs)if(!x.dead&&!x.d.boss&&!x.agg&&x!==RT.tg&&Math.hypot(x.x-m.x,x.y-m.y)<90)hit(x)}else{hit(m);if(m.wb&&g&&b.hc%5===0){fx(m.x,m.y,80,b.skin.aura,.5);txt(b.x,b.y-60,b.tier==='god'?'สกิลไม้ตาย!':'สกิล!',b.skin.aura)}}
   if(m.dead)b.tg=null;
   if(m.wb&&Math.random()<.03){b.down=gt+5;b.emo='…';b.emE=gt+3;txt(b.x,b.y-50,'ล้ม!','#f99')}
   if(nb&&Math.random()<.04){b.down=gt+6;if(m.bot===b)m.bot=null;b.tg=null;b.emo='…';b.emE=gt+3}}}continue}}
 b.wt-=dt;if(b.wt<=0){b.wt=R(3,8);b.tx=cl(b.x+R(-250,250),80,M.sz-80);b.ty=cl(b.y+R(-250,250),M.town?430:80,M.sz-80)}
 if(b.tx!=null&&Math.hypot(b.tx-b.x,b.ty-b.y)>4){step(b,b.tx,b.ty,(b.tier==='god'?120:90)*dt);b.mv=true}}}
function sReady(){const c=STORY[P.story];if(!c||!c.g)return false;const g=c.g;return g.k==='kill'?P.sprog>=g.n:g.k==='job'?JOBS[P.job].t>=g.n:!!P.sdone}
function sgoal(c){const g=c.g;if(g.k==='kill')return`ปราบ ${MB[g.m].n} ${Math.min(P.sprog,g.n)}/${g.n}`;if(g.k==='job')return g.n===1?'เปลี่ยนเป็นอาชีพแรก (Job Lv 10)':'เลื่อนเป็นอาชีพขั้น 2 (Job Lv 40)';return`ปราบ MVP ${MB[g.m].n} ที่${MAPS[MAPS.findIndex(m=>m.mvp===g.m)].n}`}
function rewTxt(r){const a=[];if(r.e)a.push('EXP '+Math.round(r.e*100)+'% ของเลเวล');if(r.z)a.push(fmt(r.z)+' z');(r.i||[]).forEach(([id,q])=>a.push(IT[id].n+(q>1?' ×'+q:'')));return a.join(' · ')}
function initAmb(){RT.amb=[];const n=P.map===5?10:36;for(let i=0;i<n;i++)RT.amb.push({x:Math.random(),y:Math.random(),s:R(.5,1.5),p:R(0,6)})}


