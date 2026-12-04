// ===== gear is bound to its job line: items of another line can't be worn (novice/unbound items fit everyone) =====
function myFam(){let L=line(P.job);if(L.length<2&&P.jprev)L=line(P.jprev);return L[1]||'novice'}
function famOk(d){return !d||!d.fam||d.fam==='novice'||d.fam===myFam()}
{const _j=jfam;jfam=function(){const r=_j();if(r.f==='novice'&&P.job!=='novice')r.f=myFam();return r}}
{const _c=canEq;canEq=function(d){return _c(d)&&famOk(d)}}
function eqWhy(d){if(!d||d.t!=='eq')return'';if((d.lv||1)>PL())return'ต้อง Lv '+d.lv+' (ตอนนี้ '+PL()+')';if(!famOk(d))return'เป็นของ'+(CFN[d.fam]||d.fam);if(d.s==='w'&&!JOBS[P.job].w.includes(d.wt))return JOBS[P.job].n+'ใช้อาวุธประเภทนี้ไม่ได้';if(d.s==='sh'&&twoH())return'ถืออาวุธสองมืออยู่ ใส่โล่ไม่ได้';return'ยังสวมไม่ได้'}
function famRelabel(){const WF={bow:'archer',staff:'mage',katar:'thief',mace:'acol',axe:'merch',spear:'sword',sword:'sword',dagger:'thief'};let n=0;try{for(const k in IT){const d=IT[k];if(!d||d.t!=='eq'||d.s!=='w'||!d.fam||d.fam==='novice'||!d.wt)continue;const c=CATD[k];if(c&&c!==d&&c.fam&&c.wt===d.wt&&c.fam!==d.fam){d.fam=c.fam;n++;continue}if(!famW(d.fam).includes(d.wt)&&!(d.wt==='dagger')){const f=WF[d.wt];if(f&&f!==d.fam){d.fam=f;n++}}}}catch(e){}if(n){try{save();RT.dirty=1}catch(e){}}}
famRelabel();setTimeout(()=>{try{famRelabel()}catch(e){}},1200);
function famFix(){let n=0;for(const s in P.eq){const e=P.eq[s];if(e&&IT[e.id]&&!famOk(IT[e.id])){P.inv.push(e);P.eq[s]=null;n++}}if(n){RT.gl=null;RT.dirty=1;calc();msg('ถอดของที่ไม่ใช่สาย'+(CFN[myFam()]||'').replace('สาย','')+' ออก '+n+' ชิ้น (อยู่ในกระเป๋า)','#ffb070');save()}}
{const _a=act;act=function(a,v){const j0=P.job,r=_a(a,v);if(P.job!==j0)setTimeout(famFix,50);return r}}
{const _ei=eqInfo;eqInfo=function(d){const s=_ei(d);try{if(d&&d.fam&&d.fam!=='novice'){const ok=famOk(d);return`<b style="color:${ok?'#9fe08f':'#ff7a6a'}">เฉพาะ${CFN[d.fam]||d.fam}</b>${ok?'':' (ไม่ใช่สายของคุณ)'} · `+s}}catch(e){}return s}}
setTimeout(()=>{try{if(P&&P.name)famFix()}catch(e){}},1500);
