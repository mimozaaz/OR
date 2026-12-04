// ================= COMBAT =================
const fx=(x,y,r,c,d=.5)=>RT.fx.push({x,y,r,c,t:0,d});
const txt=(x,y,s,c,b)=>RT.tx.push({x,y,s:String(s),c,b,t:0});
const JDM={knight:2,duelist:1.1,reaver:1.6,wizard:.75,sage:1.1,warlock:1.15,hunter:.95,ranger:1.4,bard:1.25,priest:2.2,monk:.62,exorcist:.8,assassin:.9,rogue:1.15,ninja:.8,smith:1.15,alch:1.2,merc:2};
function hurt_core(m,d,c,big,nk){if(m.dead)return;if(m.wb&&RT.wev&&RT.wev.k==='boss')RT.wev.pd+=d;if(!nk)d=Math.max(1,Math.round(d*(JDM[P.job]||1)));if(m.d.boss||m.d.mini){const gp=m.lv-PL(),w=P.eq.w&&IT[P.eq.w.id];let f=gp>0?Math.max(.15,1-gp*.06):1;if(!w||(w.lv||1)<m.lv-30)f*=.6;d=Math.max(1,Math.round(d*f))}m.hp-=d;if(m.tr){m.agg=0;if((m.trd=(m.trd||0)+1)<=14)dropLoot('zeny',m.x,m.y,Math.max(2,Math.round(m.lv*R(1.5,3))))}else m.agg=1;m.hf=gt+.1;txt(m.x+R(-6,6),m.y-28*m.d.sz-6,d,c,big);if(!nk&&!m.d.boss&&m.d.spd){const a=Math.atan2(m.y-P.y,m.x-P.x),k=big?110:0;if(k)m.vx=(m.vx||0)+Math.cos(a)*k;m.vy=(m.vy||0)+Math.sin(a)*k}if(big)RT.shk=Math.max(RT.shk,3);if(m.hp<=0)kill(m)}
function inflictM(m,k){if(m.dead||m.d.boss)return;(m.st=m.st||{})[k]=gt+STDUR[k]*1.5;txt(m.x,m.y-28*m.d.sz-22,STN[k],STC[k])}
function phys(m,mul=1,flat=0,fc=false,el){if(m.dead)return;const cr=fc||Math.random()*100<S.crit;
 if(!cr&&Math.random()*100>cl(80+S.hit-m.flee,5,95))return txt(m.x,m.y-28*m.d.sz-6,'MISS','#ddd');
 let d=S.atk*R(.92,1.08)*mul+flat;if(cr){d*=1.4;RT.hs=Math.max(RT.hs||0,.045);burst(m.x,m.y-16,'crit',10);txt(m.x,m.y-28*m.d.sz-26,'CRITICAL','#ffd23a')}else d*=100/(100+m.def);d*=elm(el||S.wel,m.d.el||'neu');if(m.d.boss)d*=1+S.boss/100;
 const dd=Math.max(1,Math.round(d));hurt(m,dd,cr?'#ffd23a':'#fff',cr);ugAdd(cr?3:1.6);if(S.ls)P.hp=Math.min(S.maxhp,P.hp+dd*S.ls/100)}
function mag(m,mul,el){if(m.dead)return;let d=S.matk*R(.92,1.08)*mul*100/(100+m.mdef)*elm(el||'neu',m.d.el||'neu');if(m.d.boss)d*=1+S.boss/100;hurt(m,Math.max(1,Math.round(d)),'#9fd0ff')}
function attack(m){RT.face=m.x<P.x?-1:1;RT.swing=gt;
 const g=RT.gen;if(S.ranged)RT.fx.push({ar:1,x:P.x,y:P.y-22,x2:m.x,y2:m.y-12,t:0,d:.14});else vf({k:'slash',x:m.x,y:m.y-16,r:24,a:RT.face>0?-.5:2.6,C:VC[S.wel]||VC.neu,d:.2,dl:.1});
 RT.q.push({t:gt+(S.ranged?.14:.15),f:()=>{if(g!==RT.gen||m.dead)return;
 burst(m.x,m.y-14,S.wel,3);phys(m);
 if(S.dbl&&!m.dead&&Math.random()*100<S.dbl)phys(m);if(S.pois&&!m.dead&&Math.random()*100<S.pois)inflictM(m,'poison');
 if(S.falc&&!m.dead&&Math.random()*100<S.luk*.3+S.falc*1.5){txt(m.x,m.y-28*m.d.sz-24,'เหยี่ยว!','#7fe0ff');hurt(m,Math.round(S.atk*(.6+.2*S.falc)),'#7fe0ff')}}})}
function gain(ex,jx){
 if(P.blv<MAXLV){P.bx+=ex;while(P.blv<MAXLV&&P.bx>=expNext(P.blv)){P.bx-=expNext(P.blv);P.blv++;P.stp+=STPL;lvup('BASE LEVEL UP! Lv '+P.blv)}if(P.blv>=MAXLV)P.bx=0}
 const mj=maxJ(),t=JOBS[P.job].t;if(P.jlv<mj){P.jx+=jx;while(P.jlv<mj&&P.jx>=jobNext(P.jlv,t)){P.jx-=jobNext(P.jlv,t);P.jlv++;P.skp++;lvup('JOB LEVEL UP! Lv '+P.jlv)}if(P.jlv>=mj)P.jx=0}}
function lvup(s){calc();P.hp=S.maxhp;P.sp=S.maxsp;ban(s);fx(P.x,P.y,70,'#ffe27a',.9);msg(s,'#ffe27a')}
