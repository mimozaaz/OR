// ===== MVP SCALE: บอส/มินิบอสถึกและตีแรงตามพลังผู้เล่น =====
// HP = DPS เป้าเดียวของผู้เล่น × MVPS.ttk (วินาที) · ตีธรรมดาต่อที = maxhp × MVPS.hit
const MVPS={ttk:{boss:110,mini:40},hit:{boss:.16,mini:.09}};
{mw('newMob',function(next,id,...a){const m=next(id,...a);try{const d=m&&m.d;if(!d||!(d.boss||d.mini)||m.sum||m.wb||m.tw)return m;
  const k=d.boss?'boss':'mini',hp=Math.round(pkDps()*MVPS.ttk[k]);if(hp>m.mhp)m.hp=m.mhp=hp;
  const per=S.maxhp*MVPS.hit[k],atk=Math.round((per/Math.max(.1,1-(S.red||0)/100)+(S.sdef||0))*(80+(S.def||0))/80);if(atk>m.atk)m.atk=atk;m.hit=Math.max(m.hit||0,S.flee+15)}catch(e){console.error(e)}return m})}
