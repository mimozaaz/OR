// ===== motion kit: 2D port of stylized-character recipes (springs from f/ζ, fixed 1/120 s step, gait by distance) =====
const MO_H=1/120,moK=f=>(2*Math.PI*f)**2,moC=(f,z)=>2*z*2*Math.PI*f;
const MO={lean:[moK(2.6),moC(2.6,.55)],sq:[moK(4),moC(4,.42)],hat:[moK(1.6),moC(1.6,.45)],fl:[moK(7),moC(7,.75)]};
function moStep(o,x,y,a,dt){let s=o._mo;const fx=a.fx||1;
 if(!s)s=o._mo={px:x,py:y,vx:0,vy:0,ax:0,acc:0,ln:0,lv:0,sq:0,sv:0,ht:0,hv:0,fl:fx>0?-1:1,fv:0,ph:0,mv:false,atk:a.atkT,hu:a.hurtT,still:0};
 dt=Math.max(0,Math.min(dt||0,.1));const dx=x-s.px,dy=y-s.py,dd=Math.hypot(dx,dy);s.px=x;s.py=y;
 if(dd>80||!dt){s.vx=s.vy=s.ax=0}else{const k=1-Math.exp(-16*dt),nvx=s.vx+(dx/dt-s.vx)*k;s.ax+=((nvx-s.vx)/dt-s.ax)*(1-Math.exp(-10*dt));s.vx=nvx;s.vy+=(dy/dt-s.vy)*k}
 const sp=Math.hypot(s.vx,s.vy),mv=!!a.mv&&sp>8,me=o===RT,dust=(n,vx)=>{if(!me||RT.pt.length>240||(P&&P.eco&&Math.random()<.6))return;for(let i=0;i<n;i++)RT.pt.push({x:x+R(-8,8),y:y-R(0,3),c:'rgba(190,170,140,.55)',l:.45,m:.45,s:PX*(1+Math.random()),vx:vx+R(-18,18),vy:-R(6,22),g:0})};
 if(mv&&!s.mv){s.sv-=1.5;s.lv+=Math.sign(s.vx||fx)*.9;dust(4,-Math.sign(s.vx||fx)*30)}
 if(!mv&&s.mv){s.sv+=2.2;s.lv-=s.ln*4;dust(3,Math.sign(s.vx||fx)*25)}s.mv=mv;
 if(mv&&dd<80){const p0=Math.floor(s.ph);s.ph+=dd/22;if(Math.floor(s.ph)!==p0){s.sv+=.9+Math.min(.6,sp/200);if(me&&Math.random()<.35)dust(1,0)}}else s.ph=Math.round(s.ph);
 if(a.atkT!==s.atk){s.atk=a.atkT;s.sv-=1.3;s.lv+=fx*.8}
 if(a.hurtT!=null&&a.hurtT!==s.hu){s.hu=a.hurtT;s.sv+=1.8;s.lv+=(a.hurtD||-fx)*1.6;s.hv+=(a.hurtD||-fx)*3}
 const lt=Math.max(-1,Math.min(1,s.vx/140))*.085+Math.max(-1,Math.min(1,s.ax/900))*.05,ft=fx>0?-1:1;
 s.acc+=dt;let n=0;while(s.acc>=MO_H&&n<8){const h=MO_H;
  s.lv+=(-MO.lean[0]*(s.ln-lt)-MO.lean[1]*s.lv)*h;s.ln+=s.lv*h;
  s.sv+=(-MO.sq[0]*s.sq-MO.sq[1]*s.sv)*h;s.sq+=s.sv*h;
  s.hv+=(-MO.hat[0]*s.ht-MO.hat[1]*s.hv-s.ax*.004)*h;s.ht+=s.hv*h;const lim=.45;if(Math.abs(s.ht)>lim*.7){const e=(Math.abs(s.ht)-lim*.7)/(lim*.3);s.hv*=Math.exp(-3*h*(1+e*4));if(Math.abs(s.ht)>lim){s.ht=Math.sign(s.ht)*lim;s.hv*=-.2}}
  s.fv+=(-MO.fl[0]*(s.fl-ft)-MO.fl[1]*s.fv)*h;s.fl+=s.fv*h;s.acc-=h;n++}if(n>=8)s.acc=0;
 s.sq=Math.max(-.12,Math.min(.14,s.sq));s.bob=mv?-Math.abs(Math.sin(Math.PI*s.ph))*Math.min(1,sp/70)*2.6:0;return s}
function drawHero(o,spr,a){const Q=MSPR[spr];loadMon(spr);const im=MIMG[spr];const x=a.x!=null?a.x:o.x,y=a.y!=null?a.y:o.y;
 if(a.aura||a.glow){const c=a.aura||a.glow,a0=cx.globalAlpha,q=.5+.5*Math.sin(gt*3);cx.globalAlpha=a0*(.18+.14*q);el(x,y,20,7,c);cx.globalAlpha=a0*.85;for(let i=0;i<3;i++){const t=(gt*.7+i/3)%1;el(x+Math.sin(i*2.1+gt)*12,y-t*60,1.6,1.6,c)}cx.globalAlpha=a0}
 if(a.gear)drawGearBack(o._hh&&o._hh._ax!=null?o._hh._ax:x,y,a.gear);
 if(Q&&im&&im.complete&&im.naturalWidth){const h=o._hh||(o._hh={});h.d={spr,ms:HERO_H/(Q.h||HERO_H)};const gs=spr[0]==='g'&&a.mv;h._hero=1;h.x=x;h._ry=y;h._mo=moStep(o,x,y,a,RT.dt);h.y=gs?y-Math.abs(Math.sin(gt*2.2+h._mo.ph))*2:y;h.hat=a.hat||null;h.bhead=a.gear&&!a.hat?a.gear.bhead:null;if(a.hurtT!=null){h.hurtT=a.hurtT;h.hurtD=a.hurtD||1}h.mv=a.mv;h.fx=a.fx;h.atkT=a.atkT;h.ga=a.ga||null;h.ph=o.ph||(o.ph=Math.random()*6);h.dead=false;h.hf=0;h.img=a.dye?dyed(spr,a.dye):null;drawMonSpr(h);if(a.gear)gearEmit(h._ax!=null?h._ax:x,y,a.gear,gt-(a.atkT||-9)<.15);if(a.fam)drawFam(x,y,a.fx||1,a.fam,o);return true}return false}
function jobCard(j,can){const J=JOBS[j],core=Object.keys(SK).find(k=>SK[k].j===j&&SK[k].core),kids=Object.keys(JOBS).filter(k=>JOBS[k].p===j);
 return`<div class="jc"><div class="jh">${thumb(JOBSPR[j]||'h_drift')}<div><b>${J.n}</b> <span class="ez">${'★'.repeat(JEZ[j]||2)}${'☆'.repeat(3-(JEZ[j]||2))}</span><br><span class="sub">${JDESC[j]||''}</span></div></div>${core?`<p class="jk">สกิลหลัก: <b>${SK[core].n}</b> — ${SK[core].d.replace('สกิลหลัก · ','')}</p>`:''}${PASV[j]?`<p class="jk">พรสวรรค์: <b>${PASV[j][0]}</b> (${bonusTxt(PASV[j][1])})</p>`:''}${kids.length?`<p class="jk">ขั้นสองไปได้: ${kids.map(k=>JOBS[k].n).join(' · ')}</p>`:''}${can?`<button class="wide" data-a="job" data-v="${j}">เลือก ${J.n}</button>`:''}</div>`}
function thumb(spr){const Q=MSPR[spr];loadMon(spr);if(!Q)return'';const fr=(Q.an.idle||Q.an.walk)[0],sc=Math.min(34/fr[3],34/fr[2]),im=MIMG[spr],sw=im&&im.naturalWidth?im.naturalWidth:1024;
 return`<span class="thb" style="width:${Math.round(fr[2]*sc)}px;height:${Math.round(fr[3]*sc)}px;background:url(m/${spr}.png) -${Math.round(fr[0]*sc)}px -${Math.round(fr[1]*sc)}px/${Math.round(sw*sc)}px auto no-repeat"></span>`}
function dollEl(){const spr=pSpr(),Q=MSPR[spr];if(!Q)return'';const fr=(Q.an.idle||Q.an.walk)[0],sc=1.5,im=MIMG[spr],sw=im&&im.naturalWidth?im.naturalWidth:1024;let url='m/'+spr+'.png';{const dk=P.wear.dye&&SKINS.find(x=>x.id===P.wear.dye),c=dk&&dyed(spr,dk.dye);if(c){try{url=c._u||(c._u=c.toDataURL())}catch(e){}}}
 return`<div class="dl" style="width:${Math.round(fr[2]*sc)}px;height:${Math.round(fr[3]*sc)}px;background:url(${url}) -${Math.round(fr[0]*sc)}px -${Math.round(fr[1]*sc)}px/${Math.round(sw*sc)}px auto no-repeat;transform:scaleX(-1);position:relative">${dollHat(spr,Q,fr,sc)}</div>`}
function dollHat(spr,Q,fr,sc){const hid=P.wear.hat,t=hid&&SKINS.find(x=>x.id===hid),im=MIMG[spr];if(!t||!im||!im.complete||!im.naturalWidth)return'';try{const h=headAt(spr,im,fr,Q),r=hatPix(t),g=h[2]/18*sc,u=r._u||(r._u=r.c.toDataURL()),cxp=(h[0]-fr[4])*sc,cyp=(h[1]+h[2]*.62-fr[5])*sc;
 return`<img src="${u}" alt="" style="position:absolute;image-rendering:pixelated;pointer-events:none;left:${(cxp-(r.w-r.ax)*r.ps*g).toFixed(1)}px;top:${(cyp+(36-r.ay*r.ps)*g).toFixed(1)}px;width:${(r.w*r.ps*g).toFixed(1)}px;height:${(r.h*r.ps*g).toFixed(1)}px;transform:scaleX(-1)">`}catch(e){return''}}
