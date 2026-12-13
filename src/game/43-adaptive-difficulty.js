// ===== adaptive difficulty: normal monsters tune to the player's real power (early never harder than base, late keeps up with gear stacking) =====
function dzT(){const L=PL();return{ttk:L<15?2.2:L<30?3:L<60?3.5:3.4,dmg:L<15?.04:L<30?.06:.07}}
// overlevelled maps stay at their base strength so getting stronger shows; on-level maps tune gently (capped low)
function dzOver(m){return m&&(PL()-(m.lv||0))>=8}
function dzGet(){const z=P.dz||(P.dz={hp:1,atk:1,ttk:0,dmg:0});if(!z.v2){z.v2=1;z.hp=Math.min(z.hp,2.2);z.atk=Math.min(z.atk,1.8)}return z}
{mw('newMob',function(_n,id){const m=_n(id);const d=m.d;if(!d.boss&&!d.mini&&!m.tw&&!dzOver(m)){const z=dzGet();m.hp=m.mhp=Math.max(1,Math.round(m.mhp*z.hp));m.atk=Math.max(1,Math.round(m.atk*z.atk));m.exp=Math.round(m.exp*Math.min(1.8,Math.max(1,Math.sqrt(z.hp*z.atk))))}return m})}
{mw('hurt',function(_h,m,...a){const h0=m&&!m.dead?m.hp:0;const r=_h(m,...a);if(m&&!m.d.boss&&!m.d.mini){const dd=Math.max(0,h0-Math.max(0,m.hp));if(dd>0){RT.dOut=(RT.dOut||0)+dd;RT.lastHit=gt}}return r})}
{const _u=update;update=function(dt){const h0=P.hp,mh=S&&S.maxhp;const r=_u(dt);if(!P.dead&&mh){if(P.hp<h0){RT.dIn=(RT.dIn||0)+(h0-P.hp)/mh;RT.lastHurt=gt}if(gt-(RT.lastHit||-9)<1.2||gt-(RT.lastHurt||-9)<1.2)RT.cT=(RT.cT||0)+dt}return r}}
{mw('kill',function(_k,m){const r=_k(m);try{const d=m.d;if(!d.boss&&!d.mini&&!m.tw&&!M_town()&&!dzOver(m)){const z=dzGet(),T=dzT(),ct=RT.cT||0;RT.kc2=(RT.kc2||0)+1;
 if(ct>=4&&RT.kc2>=3){const dps=(RT.dOut||0)/ct,lv=PL(),base=(20+2*lv**1.75)*.75*mobHG(lv)*z.hp,ttk=base/Math.max(1,dps),dmg=(RT.dIn||0)/RT.kc2;RT.dOut=RT.dIn=RT.cT=0;RT.kc2=0;
  z.ttk=z.ttk?z.ttk*.7+ttk*.3:ttk;z.dmg=z.dmg?z.dmg*.7+dmg*.3:dmg;z.n=(z.n||0)+1;
  const st=x=>Math.max(.92,Math.min(1.08,x));z.hp*=st(Math.pow(T.ttk/z.ttk,.35));z.atk*=st(Math.pow(T.dmg/Math.max(.004,z.dmg),.3));
  const early=PL()<15,mid=PL()<30;z.hp=Math.max(.5,Math.min(early?1:mid?1.5:2.2,z.hp));z.atk=Math.max(.45,Math.min(early?1:mid?1.35:1.8,z.atk))}}}catch(e){}return r})}
{mw('die',function(_d,...a){const z=dzGet();z.atk=Math.max(.45,z.atk*.85);z.hp=Math.max(.5,z.hp*.93);RT.dOut=RT.dIn=RT.cT=0;RT.kc2=0;return _d(...a)})}
function M_town(){const M=MAPS[P.map];return !M||M.town}
function dzLabel(){const z=dzGet(),v=Math.sqrt(z.hp*z.atk);return v<.75?'ผ่อนให้':v<1.15?'ปกติ':v<1.8?'ท้าทาย':v<2.6?'โหด':'นรก'}
if(!P.stv4&&P.name){const T=(JOBS[P.job]||{}).t||0,L=Math.max(1,P.blv),t=(T===0?1+L:T===1?10+L:54+L)+(P.rn||0);for(const k in P.st)P.st[k]=1;P.stp=t;P.stv4=1;P.stv3=1;setTimeout(()=>{msg('ระบบแต้มใหม่: เลเวลละ 1 แต้ม · เปลี่ยนอาชีพแล้ว Base Lv กลับเป็น 1 (พลังคงเดิม) · คืนแต้มให้ลงใหม่ '+t+' แต้ม','#ffd36a');try{calc()}catch(e){}},1500)}
