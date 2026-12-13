// ===== FUN: combo streak, treasure carrier, monster rush, hitstop =====
let TWI=-1;
function twPool(T){const all=Object.keys(MB).filter(id=>{const d=MB[id];return !d.boss&&!d.mini&&!d.n2&&MAPS.some(M=>!M.secret&&(M.mobs||[]).some(x=>x[0]===id))});return all.sort((a,b)=>Math.abs(MB[a].lv-T)-Math.abs(MB[b].lv-T)).slice(0,4)}
function twSpawn(){const t=RT.tw,f=t.f,T=Math.min(150,4+f*2),sc=1+Math.max(0,f-73)*.07,pool=twPool(T),n=Math.min(16,5+Math.floor(f/3));
 for(let i=0;i<n;i++){const m=spawnAround(pool[RI(0,pool.length-1)],180,380);m.tw=1;m.agg=1;m.hp=m.mhp=Math.round(m.mhp*sc);m.atk=Math.round(m.atk*sc)}
 if(f%10===0&&f>=20&&twBoss(T,sc));else if(f%5===0){const mi=Object.keys(MB).filter(id=>MB[id].mini).sort((a,b)=>Math.abs(MB[a].lv-T)-Math.abs(MB[b].lv-T))[0];if(mi){const m=spawnAround(mi,200,300);m.tw=1;m.agg=1;m.hx=null;m.hp=m.mhp=Math.round(m.mhp*sc*.7);m.atk=Math.round(m.atk*sc);ban('ชั้น '+f+': มินิบอส '+m.d.n)}}
 else ban('ชั้น '+f);twAffix(t);t.st='fight';t.n=RT.mobs.filter(m=>m.tw&&!m.dead).length}
function twStart(f){P.twVis=1;enterMap(TWI,500,520);RT.tw={f,st:'wait',t:gt+2.2,t0:gt};msg('หอคอยไร้จุดจบ · เริ่มที่ชั้น '+f+' · ออกได้ที่ประตูด้านล่าง (ปิดออโต้ก่อน)','#d8b0ff')}
function twTick(){const t=RT.tw;if(!t)return;if(P.map!==TWI){RT.tw=null;return}
 if(t.st==='wait'){if(gt>t.t)twSpawn();return}
 const left=RT.mobs.filter(m=>m.tw&&!m.dead&&!m.gone).length;t.left=left;
 if(left===0){const f=t.f,lv=Math.min(150,4+f*2);twReward(f);P.twBest=Math.max(P.twBest||0,f);dropLoot('zeny',P.x+R(-30,30),P.y+20,Math.round(lv*R(8,14)*(1+f/20)));{const tq=Math.max(.15,Math.min(1,lv/Math.max(1,PL())));gain(Math.round(expNext(P.blv)*(.012+f*.0008)*tq),Math.round(jobNext(P.jlv,JOBS[P.job].t)*.015*tq))}
  if(f%10===0)chest(P.x,P.y+30,lv,2);else if(f%5===0)chest(P.x,P.y+30,lv,1);
  P.hp=Math.min(S.maxhp,P.hp+S.maxhp*.25);P.sp=Math.min(S.maxsp,P.sp+S.maxsp*.25);msg('ผ่านชั้น '+f+'! ฟื้น 25% · ชั้นต่อไปใน 3 วิ','#d8b0ff');t.f++;t.st='wait';t.t=gt+3.5;fx(P.x,P.y,80,'#d8b0ff',.7)}}
