// ================= LOOP =================
function step(o,x,y,s){const dx=x-o.x,dy=y-o.y,d=Math.hypot(dx,dy);if(d<1)return;const k=Math.min(s,d)/d;if((o.d||o.j)&&blocked(o.x+dx*k,o.y+dy*k)){o.wt=0;return}o.x+=dx*k;o.y+=dy*k;o.mv=true;if(Math.abs(dx)>1)o.fx=dx<0?-1:1}
function update(dt){gt+=dt;RT.dt=dt;RT.shk=Math.max(0,RT.shk-dt*25);if(!P||!S)return;const M=MAPS[P.map];
 RT.mobs=RT.mobs.filter(m=>!m.gone);
 if(M.mvp&&!RT.mobs.some(m=>m.d.boss&&!m.sum)&&Date.now()>=P.mvp[P.map]){const b=newMob(M.mvp);RT.mobs.push(b);ban('MVP '+b.d.n+' ปรากฏตัวแล้ว!');msg('MVP '+b.d.n+' ปรากฏตัวใน '+M.n,'#ffb02a')}
 if(M.mini&&!RT.mobs.some(m=>m.d.mini&&!m.sum)&&Date.now()>=((P.minit||{})[P.map]||0)){loadMon(MB[M.mini].spr||M.mini);const b=newMob(M.mini);RT.mobs.push(b);msg('มินิบอส '+b.d.n+' ปรากฏตัวในแมพ','#d0a0ff')}
 RT.nt=(RT.nt||0)-dt;if(RT.nt<=0){RT.nt=2;const nf=night(),nid=M.night;if(nid){const ns=RT.mobs.filter(m=>m.d.n2);if(nf>.5&&ns.filter(m=>!m.dead).length<4){RT.mobs.push(newMob(nid));if(!ns.length)msg('ความมืดปกคลุม '+MB[nid].n+' ออกล่าแล้ว','#b8a8ff')}if(nf<.2)ns.forEach(m=>{if(!m.agg&&m!==RT.tg)m.gone=1})}}
 RT.moving=false;
 if(!P.dead&&P.name){
  let ch=false;for(const k in RT.bf)if(RT.bf[k].t<gt){delete RT.bf[k];ch=true;if(SK[k].bf(1).shield)RT.shield=0}if(RT.endow&&RT.endow.t<gt){RT.endow=null;ch=true;msg('ธาตุอาวุธหมดเวลาแล้ว')}if(ch)calc();
  RT.reg-=dt;if(RT.reg<=0){RT.reg=1;if(RT.pst.poison>gt){P.hp=Math.max(1,P.hp-S.maxhp*.015);txt(P.x,P.y-44,'พิษ','#7fe07f')}if(!Number.isFinite(P.hp))P.hp=Number.isFinite(RT.lhp)?RT.lhp:S.maxhp;if(!Number.isFinite(P.sp))P.sp=Number.isFinite(RT.lsp)?RT.lsp:S.maxsp;RT.lhp=P.hp;RT.lsp=P.sp;if(RT.pst.burn>gt){P.hp-=S.maxhp*.02;txt(P.x,P.y-44,'ไหม้','#ff9a4a');if(P.hp<=0){die();return}}const f=(M.town?5:gt-RT.hitT>3?3:1)*(gt-RT.hitT>3?1:.3);P.hp=Math.min(S.maxhp,P.hp+S.maxhp*.004*(1+S.vit/60+S.hpr*.3)*f);P.sp=Math.min(S.maxsp,P.sp+Math.max(1,S.maxsp*.006*(1+S.int/60+S.spr*.3))*f)}
  if(!P.auto&&!M.town&&P.hp<S.maxhp*(P.ahp||40)/100&&gt-RT.hitT<4)usePot('hp',true);
  if(!P.auto&&!M.town&&(P.asp??30)>0&&P.sp<S.maxsp*(P.asp??30)/100&&(gt-RT.hitT<4||RT.tg))usePot('sp',true);
  if(P.auto&&!M.town){
   if(P.hp<S.maxhp*(P.ahp||40)/100)usePot('hp',true);if((P.asp??30)>0&&P.sp<S.maxsp*(P.asp??30)/100)usePot('sp',true);if((RT.pst.poison>gt||RT.pst.burn>gt||RT.pst.freeze>gt)&&cnt('gpot')&&gt>=RT.potT){useItem(P.inv.findIndex(e=>e.id==='gpot'));RT.potT=gt+.4}
   if(RT.wev&&RT.wev.k==='boss'&&!RT.wev.m.dead&&RT.tg!==RT.wev.m&&D(P,RT.wev.m)<1000&&gt>RT.pauseT&&!RT.npc)RT.tg=RT.wev.m;
    if(gt>RT.pauseT&&!RT.tg&&!RT.npc&&!RT.mv&&!RT.gath&&!RT.gn){const l=P.apick&&nearLoot(450);if(l)RT.mv={x:l.x,y:l.y,lo:l};else{const nn=P.agat&&!RT.rush&&(RT.nodes||[]).some(n=>!n.rt&&n.k!=='F'&&D(P,n)<520&&!RT.mobs.some(m=>!m.dead&&D(m,n)<220&&m.d.aggro))&&!RT.mobs.some(m=>!m.dead&&m.agg&&D(P,m)<350);if(!nn)RT.tg=nearest(P,800,1)}}
   if((RT.ug||0)>=100&&RT.tg&&(RT.tg.d.boss||RT.tg.d.mini||RT.mobs.filter(m=>!m.dead&&D(P,m)<260).length>=3))ult();
   if(RT.tg&&!RT.pend)for(const id of P.hot){const s=id&&SK[id],l=id&&P.sk[id];if(!s||!l||(RT.cd[id]||0)>=gt||P.sp<=s.sp(l)+S.maxsp*.15)continue;if(s.t==='buff'){if(RT.bf[id])continue;cast(id);break}if(s.t==='heal'&&P.hp>=S.maxhp*.6)continue;cast(id);break}}
  let goal=null;const ok=canAct();
  if(RT.tg&&RT.tg.dead){RT.tg=null;RT.pend=null}
  const KM=P.auto&&!M.town&&(S.ranged||line(P.job).includes('mage')),h0=P.hot[0],hs=h0&&SK[h0],spOK=hs&&P.sk[h0]&&(hs.t==='dmg'||hs.t==='aoe')&&P.sp>hs.sp(P.sk[h0]);
  if(!ok){}else if(RT.tg){const rg=(RT.pend?(SK[RT.pend].rng||S.range):S.range)+RT.tg.r,dt0=D(P,RT.tg);
   if(dt0>rg){if(KM&&!S.ranged&&spOK&&!RT.pend&&dt0<(hs.rng||260)+RT.tg.r)RT.face=RT.tg.x<P.x?-1:1;else goal=RT.tg}else{RT.face=RT.tg.x<P.x?-1:1;if(RT.pend){const id=RT.pend;RT.pend=null;doCast(id,RT.tg)}else if(RT.acd<=0){attack(RT.tg);RT.acd=S.delay/1000}}}
  if(KM&&ok&&RT.tg&&!RT.tg.dead&&RT.tg.d.spd>0&&!RT.pend){const t=RT.tg,dd=D(P,t);if(dd<t.r+42&&(S.ranged?RT.acd>.15:true)&&gt>(RT.kiteCD||0)){const M2=MAPS[P.map];for(let i=0;i<6;i++){const a=Math.atan2(P.y-t.y,P.x-t.x)+R(-.9,.9),k={x:cl(P.x+Math.cos(a)*120,20,M2.sz-20),y:cl(P.y+Math.sin(a)*120,20,M2.sz-20)};if(!blocked(k.x,k.y)&&losOK(P.x,P.y,k.x,k.y)){RT.kite=k;RT.kiteT=gt+.7;RT.kiteCD=gt+1.3;break}}}}
  if(RT.kite){if(gt<RT.kiteT&&ok&&RT.tg&&!RT.tg.dead&&D(P,RT.kite)>6)goal=RT.kite;else RT.kite=null}
  if(goal===RT.kite&&RT.kite){}else if(!ok||RT.tg){}
  else if(RT.npc){if(D(P,RT.npc)>58)goal=RT.npc;else{const n=RT.npc;RT.npc=null;openNpc(n)}}
  else if(RT.mv){if(RT.mv.lo&&(RT.mv.lo.got||!RT.loot.includes(RT.mv.lo))){RT.mv=null}else{goal=RT.mv;if(RT.mv.lo){RT.mv.x=RT.mv.lo.x;RT.mv.y=RT.mv.lo.y}}}
  if(RT.mv&&goal===RT.mv){if(D(P,goal)<4){RT.mv=null;goal=null}}
  if(goal){const dg=Math.hypot(goal.x-P.x,goal.y-P.y);if(!RT.prog||RT.prog.g!==goal||dg<RT.prog.d-3)RT.prog={g:goal,d:dg,t:gt};else if(gt-RT.prog.t>1.6){RT.prog=null;if(goal===RT.tg){RT.tg.unr=gt+10;RT.tg=null;RT.pend=null}else if(goal===RT.mv)RT.mv=null;else if(goal===RT.npc)RT.npc=null;goal=null}}
  if(goal){const fg=goal,wp=navStep(goal);if(!wp){if(fg===RT.tg){RT.tg.unr=gt+10;RT.tg=null;RT.pend=null}else if(fg===RT.mv){const l=RT.loot.find(l=>l.x===fg.x&&l.y===fg.y);if(l)l.unr=1;RT.mv=null}else if(fg===RT.npc)RT.npc=null;goal=null}else goal=wp}
  if(goal){const dx=goal.x-P.x,dy=goal.y-P.y,dd=Math.hypot(dx,dy);if(dd>.5){const s=Math.min(dd,S.spd*dt),nx=cl(P.x+dx/dd*s,10,M.sz-10),ny=cl(P.y+dy/dd*s,10,M.sz-10);if(!blocked(nx,ny)){P.x=nx;P.y=ny;RT.stk=0}else if(!blocked(nx,P.y))P.x=nx;else if(!blocked(P.x,ny))P.y=ny;else{RT.stk=(RT.stk||0)+dt;RT.path=null;RT.pathT=0;if(RT.losF===undefined);RT.forceNav=gt+1.5;if(RT.stk>2){RT.stk=0;if(RT.tg){RT.tg.unr=gt+10;RT.tg=null}RT.mv=null}}RT.moving=true;if(Math.abs(dx)>2)RT.face=dx<0?-1:1}}
  RT.acd-=dt;
  if(gt>RT.portT&&!(M.tower&&P.auto&&RT.tw))for(const p of M.portals)if((!p.hid||night()>.5)&&Math.hypot(P.x-p.x,P.y-p.y)<30){enterMap(p.to,p.tx,p.ty);return}
 }
 for(const m of RT.mobs){if(m.dead){m.rt-=dt;if(m.rt<=0){m.dead=false;m.hp=m.mhp;m.agg=0;m.bot=null;m.st={};m.vx=m.vy=0;placeMob(m)}continue}
  if(m.vx||m.vy){const nx=cl(m.x+m.vx*dt,20,M.sz-20),ny=cl(m.y+m.vy*dt,20,M.sz-20);if(blocked(nx,ny))m.vx=m.vy=0;else{m.x=nx;m.y=ny}const f=Math.pow(.0005,dt);m.vx*=f;m.vy*=f;if(Math.abs(m.vx)+Math.abs(m.vy)<3)m.vx=m.vy=0}
  if(m.st){if(m.st.poison>gt||m.st.burn>gt||m.st.bleed>gt){m.dot=(m.dot||1)-dt;if(m.dot<=0){m.dot=1;hurt(m,Math.max(1,Math.round(Math.min(m.mhp*.03,60+PL()*12))),'#7fe07f',false,true);if(m.dead)continue}}if(m.st.stun>gt||m.st.freeze>gt)continue}
  if(m.bot&&!m.agg){if(m.bot.tg!==m)m.bot=null;else{m.fx=m.bot.x<m.x?-1:1;continue}}
  m.mv=false;const d=m.d,dp=P.dead?1e9:D(m,P);
  if(m.tr){if(gt>m.ttl){m.gone=1;fx(m.x,m.y,40,'#ffd36a',.5);msg('ตัวขนสมบัติหนีไปแล้ว...','#aaa');continue}if(Math.random()<dt*4)burst(m.x,m.y-18,'crit',2);if(dp<300){let a=Math.atan2(m.y-P.y,m.x-P.x)+Math.sin(gt*1.7+m.ph)*.9;const sp=((d.spd||60)*.7+40)*dt;for(let i=0;i<5;i++){const nx=m.x+Math.cos(a)*sp,ny=m.y+Math.sin(a)*sp;if(!blocked(nx,ny)&&nx>30&&ny>30&&nx<M.sz-30&&ny<M.sz-30){m.x=nx;m.y=ny;m.mv=true;m.fx=Math.cos(a)<0?-1:1;break}a+=i%2?1.2*i:-1.2*i}}continue}
  const BB=d.boss||d.mini;if(d.aggro&&!BB&&dp<200)m.agg=1;if(m.agg&&dp>(BB?460:650))m.agg=0;
  if(m.agg&&!P.dead&&BB){const hd=m.hx!=null?Math.hypot(P.x-m.hx,P.y-m.hy):0;if(dp>m.r+16){if(d.spd&&hd<150)step(m,P.x,P.y,d.spd*.7*dt);else m.fx=P.x<m.x?-1:1;m.rc=(m.rc||2)-dt;if(m.rc<=0&&dp<320){m.rc=d.boss?2.6:3.4;m.atkT=gt;const tx=P.x,ty=P.y;tele(tx,ty,46,d.boss?'#ff5a3a':'#b05aff',.8);RT.q.push({t:gt+.8,f:()=>{if(!m.dead&&!P.dead&&Math.hypot(P.x-tx,P.y-ty)<52){fx(tx,ty,60,d.boss?'#ff7a3a':'#c07aff',.5);RT.shk=6;mobHit(m,1.1,true)}else fx(tx,ty,46,'#888',.3)}})}}else{m.fx=P.x<m.x?-1:1;m.cd-=dt;if(m.cd<=0){m.cd=d.boss?1.3:d.mini?1.7:2;mobHit(m,1)}}
   if(d.boss||d.mini){m.sk-=dt;if(m.sk<=0)bossAct(m,d,dp)}}
  else if(m.agg&&!P.dead){if(dp>m.r+16){if(d.spd)step(m,P.x,P.y,d.spd*dt)}else{m.fx=P.x<m.x?-1:1;m.cd-=dt;if(m.cd<=0){m.cd=d.boss?1.3:d.mini?1.7:2;mobHit(m,1)}}
   if(d.boss){m.sk-=dt;if(m.sk<=0){m.sk=7;if(dp<170){fx(m.x,m.y,170,'#ff5a3a',.6);mobHit(m,1.8,true)}}}}
  else if(BB&&m.hx!=null&&Math.hypot(m.x-m.hx,m.y-m.hy)>30){step(m,m.hx,m.hy,(d.spd||60)*1.6*dt);m.hp=Math.min(m.mhp,m.hp+m.mhp*.08*dt)}
  else if(BB&&m.hp<m.mhp&&gt-(m.hf||0)>6){m.hp=Math.min(m.mhp,m.hp+m.mhp*.03*dt)}
  else if(d.spd){m.wt-=dt;if(m.wt<=0){m.wt=R(1.2,3.6);const c=m.pk||{x:m.hx,y:m.hy},lr=m.pk?110:170;if(Math.random()<.2){m.tx=null}else{let tx=m.x+R(-90,90),ty=m.y+R(-70,70);if(Math.hypot(tx-c.x,ty-c.y)>lr){tx=c.x+R(-60,60);ty=c.y+R(-45,45)}tx=cl(tx,40,M.sz-40);ty=cl(ty,40,M.sz-40);if(!blocked(tx,ty)){m.tx=tx;m.ty=ty}}}if(m.tx!=null){if(Math.hypot(m.tx-m.x,m.ty-m.y)<4)m.tx=null;else{step(m,m.tx,m.ty,d.spd*.55*dt);m.mv=true}}}}
 updBots(dt,M);updLoot(dt);updPet(dt);funTick(dt,M);twTick();gatherTick(dt,M);wevTick(dt,M);
 for(const q of RT.pt){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=q.g*dt;q.vx*=.96;q.l-=dt}RT.pt=RT.pt.filter(q=>q.l>0);
 RT.q=RT.q.filter(e=>{if(e.t<=gt){e.f();return false}return true});
 for(const t of RT.tx)t.t+=dt;RT.tx=RT.tx.filter(t=>t.t<1);
 for(const f of RT.fx)f.t+=dt;RT.fx=RT.fx.filter(f=>f.t<f.d);
 if(RT.flash>0)RT.flash-=dt;if(RT.vf){for(const f of RT.vf){if(f.dl>0)f.dl-=dt;else f.t+=dt}RT.vf=RT.vf.filter(f=>f.dl>0||f.t<f.d)}
 RT.sv-=dt;if(RT.sv<=0){RT.sv=15;save()}
 RT.hd-=dt;if(RT.hd<=0){RT.hd=.15;hud()}}


