// 63 · Balance pass (Dec 2026)
// - Two-handed weapons (bow, katar) lose the shield slot, so they get +1 card slot and more ATK
//   (bow x1.15, katar x1.3 vs a sword's x1.0). Generators already use the new numbers (GWK, sl);
//   this pass fixes hand-made items and gear definitions loaded from old saves, once (flag _b2).
// - Every ring gets at least 1 card slot (ring cards existed but generated rings had 0 slots).
// - Daggers: about 15% faster attacks and +5 crit to make up for their low ATK.
const BAL2H={bow:[.95,1.15,1.21],katar:[1.05,1.3,1.24]}; // [old gen mult, new gen mult, hand-made mult]
function bal2(d){
 if(!d||d.t!=='eq')return;
 if(d.s==='r'&&!d.sl)d.sl=1;
 if(d._b2)return;d._b2=1;
 if(d.s==='w'&&BAL2H[d.wt]){const m=BAL2H[d.wt],k=d.gen?m[1]/m[0]:m[2];if(d.atk)d.atk=Math.round(d.atk*k);d.sl=(d.sl||0)+1}
}
for(const k in IT)bal2(IT[k]);
if(P&&P.gdef)for(const k in P.gdef)bal2(P.gdef[k]);
if(typeof catUse==='function'){const _cu=catUse;catUse=function(...a){const r=_cu.apply(this,a);try{bal2(IT[a[0]])}catch(e){}return r}}
mw('calc',function(next,...a){const r=next(...a);if(S&&S.wt==='dagger'){S.delay=Math.max(200,S.delay*.87);S.crit+=5}return r});
try{calc()}catch(e){}
