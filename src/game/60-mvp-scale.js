// ===== MVP SCALE: บอส/มินิบอสถึกและตีแรงตามพลังผู้เล่น =====
// HP = DPS เป้าเดียวของผู้เล่น × MVPS.ttk (วินาที) · ตีธรรมดาต่อที = maxhp × MVPS.hit
const MVPS={ttk:{boss:110,mini:40},hit:{boss:.16,mini:.09}};
{mw('newMob',function(next,id,...a){const m=next(id,...a);try{const d=m&&m.d;if(!d||!(d.boss||d.mini)||m.sum||m.wb||m.tw)return m;
  const k=d.boss?'boss':'mini',R0=mvRef(m.lv),cur=pkDps(),hp=Math.round(Math.pow(R0.dps,.6)*Math.pow(cur,.4)*MVPS.ttk[k]);if(hp>m.mhp)m.hp=m.mhp=hp;
  const per=Math.pow(R0.hp,.6)*Math.pow(S.maxhp,.4)*MVPS.hit[k],atk=Math.round((per/Math.max(.1,1-(S.red||0)/100)+(S.sdef||0))*(80+(S.def||0))/80);if(atk>m.atk)m.atk=atk;m.hit=Math.max(m.hit||0,S.flee+15)}catch(e){console.error(e)}return m})}
// reference power = what you had when you first reached this boss's level: later gear/levels make the same boss genuinely easier
function mvRef(L){const T=P.mvr||{},lv=Math.min(L|0,PL());let best=null;for(const k in T){const n=+k;if(n<=lv&&(best==null||n>best))best=n}const cur={dps:pkDps(),hp:S.maxhp};if(best==null)return cur;const r=T[best];return{dps:Math.min(cur.dps,r[0]),hp:Math.min(cur.hp,r[1])}}
function mvRec(){try{if(!P||!P.name||!S)return;const T=P.mvr||(P.mvr={}),L=PL();if(!T[L]&&P.pDps>0)T[L]=[Math.round(pkDps()),Math.round(S.maxhp)]}catch(e){}}
setInterval(mvRec,5000);
