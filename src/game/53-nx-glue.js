// ================= OR GLUE =================
const SKC={set:'ชุดเซ็ต',head:'หัว',body:'ชุด',back:'หลัง/ปีก',weapon:'อาวุธ',aura:'ออร่า',off:'มือรอง'};
const TIERN=['','ธรรมดา','หายาก','Epic','Legendary','God'],TCOL=['','#cfc6b8','#5aa8ff','#c07aff','#ffa53a','#ff4a4a'];
const J_=(k,cat,n,t,look,jobs)=>Object.assign(S_(k,cat,n,t,look),{j:jobs});
const SETDEF={hat:'',halo:null,wings:null,cape:null,scarf:null,dress:null,pat:'',ghost:0,fang:0,nose:null,collar:null,beard:null,shield:null,quiver:null,pack:null,bird:null,tome:null,sunhalo:null,moonback:null,lamp:0,orbs4:0,chains:0,skulls:null,clock:null,ofuda:0,beads:null};
JSETS.forEach(([n,t,j,look],i)=>SKINS.push(J_('js'+i,'set','ชุด'+n,t,Object.assign({},SETDEF,look),[j])));
JW.forEach(([s,n,orb,wood,blade,t,jobs],i)=>SKINS.push(J_('jw'+i,'weapon',n,t,{staffT:s,orb,wood,wood2:wood,blade:blade||'#d8dce8',orb2:'#5a5e6e'},jobs)));
[['โล่ไม้กลม','#8a5a2a','#c8a060',1],['โล่อัศวิน','#c8ccd8','#c03030',2],['โล่ศรัทธา','#f0f0f4','#f0c040',3],['โล่มังกร','#2a8a6a','#f0c040',4],['โล่เพลิงนรก','#3a1010','#ff6a2a',5]].forEach(([n,a,b,t],i)=>SKINS.push(J_('sh'+i,'off',n,t,{shield:a,shield2:b},['sword','acol','merch'])));
for(const s of SKINS){if(s.cat==='set'){for(const k in SETDEF)if(!(k in s.look))s.look[k]=SETDEF[k];for(const k in s.look)if(s.look[k]===undefined)delete s.look[k]}if(s.cat==='weapon'&&!s.j)s.j=WJOB[WCLS(s.look.staffT)]||['mage']}
const SKMAP=Object.fromEntries(SKINS.map(s=>[s.k,s]));
const RESET={head:{hat:'',halo:null,tusk:0,fang:0,nose:null},body:{pat:'',dress:null,shirt:null},back:{cape:null,wings:null,quiver:null,pack:null,moonback:null,sunhalo:null},weapon:{},aura:{},off:{shield:null}};
// ---- job lines & base looks ----
const LINE=j=>{let k=j,g=0;while(JOBS[k]&&JOBS[k].t>1&&g++<5)k=JOBS[k].p;return JOBS[k]&&JOBS[k].t===1?k:'novice'};
NXB.LINE=LINE;
const JOBW={novice:['dagger','sword'],sword:['sword','spear','dagger'],mage:['staff','dagger'],archer:['bow','dagger'],acol:['mace','holy'],thief:['dagger','katar','sword'],merch:['axe','sword','dagger']};
const WTSHAPE={dagger:'dg_dagger',knife:'dg_dagger',sword:'sw_long',spear:'sp_spear',bow:'bw_long',staff:'orb',mace:'mc_mace',katar:'kt_katar',axe:'ax_axe'};
const clsOfWt=(wt,ln)=>wt==='staff'?(ln==='acol'?'holy':'staff'):wt==='knife'?'dagger':wt;
const HSTY=[['สั้น',{style:'hair',hx:''}],['ยาว',{style:'long',hx:''}],['หางม้า',{style:'hair',hx:'tail'}],['ผมตั้ง',{style:'hair',hx:'spiky'}],['มวยผม',{style:'long',hx:'bun'}],['โล้น',{style:'bald',hx:''}]];
const SKINC=['#f0c098','#d9a07a','#b97a52','#8a5a3a','#5c3424'];
function baseLook(job,hair,eye,body,seed){const ln=LINE(job),c=(JOBS[job]&&JOBS[job].c)||'#8a6a48',t2=JOBS[job]&&JOBS[job].t>=2;
 const hs=HSTY[(body&&body.hs!=null)?body.hs:(seed|0)%3][1];
 const L={id:'',style:hs.style,hx:hs.hx,hair:hair||'#3a2a20',hairD:dk(hair||'#3a2a20'),hair2:'#3a2a20',skin:(body&&body.skin)||SKINC[(seed>>2)%3+1]||'#d9a07a',eye:eye||'#2a2020',glow:eye?1:0,
  top:c,arm:lt(c),top2:'#c8a060',belt:'#2a2018',buckle:'#e8d8a0',legs:'#4a4038',legs2:'#302820',boot:'#2a1e16',staff:1,staffT:'dg_dagger',orb:'#a88a5a',wood:'#6a4a2a',wood2:'#8a6a4a',blade:'#d8dce8',...SETDEF,hood:dk(c),hood2:dk(c,.45)};
 if(ln==='novice')Object.assign(L,{top:'#c8b088',arm:'#d8c098',top2:'#8a6a3a',pat:''});
 else if(ln==='sword')Object.assign(L,{pat:'plate',arm:'#a8b0c0',top2:'#c8ccd8',legs:'#4a4e5e',legs2:'#2e3240',boot:'#3a3a48'});
 else if(ln==='mage')Object.assign(L,{pat:'sash',top2:'#f0d060',dress:c,dress2:dk(c),style:'hood',hood:c,hood2:dk(c)});
 else if(ln==='archer')Object.assign(L,{pat:'vest',shirt:'#e0d0b0',quiver:'#6a4428',legs:'#5a4a3a',legs2:'#3e3228'});
 else if(ln==='acol')Object.assign(L,{pat:'cassock',top:'#f0ece0',arm:'#f0ece0',hatg:c,dress:'#f0ece0',dress2:c});
 else if(ln==='thief')Object.assign(L,{pat:'sash',arm:dk(c),top2:'#c8a040',scarf:lt(c),legs:'#2a2a30',legs2:'#1a1a1e',boot:'#1a1a1e'});
 else if(ln==='merch')Object.assign(L,{pat:'apron2',top:'#d8ceb2',arm:'#d8ceb2',top2:c,pack:'#8a5a2a',pack2:'#5a3a1a'});
 if(t2)Object.assign(L,{cape:c,cape2:dk(c)});
 return L}
function weaponLook(L,wt,ln){const sh=wt?(wt==='staff'&&ln==='acol'?'hs_wing':WTSHAPE[wt]||'dg_dagger'):'dg_dagger';L.staffT=sh;
 if(sh==='orb')Object.assign(L,{orb:'#f08a3a',wood:'#9a5a2a',wood2:'#c07a3a'});else if(sh==='hs_wing')Object.assign(L,{orb:'#5ab8f0',wood:'#f0e0a0',wood2:'#f0e0a0'});else Object.assign(L,{orb:'#c8a040',wood:'#5a3a1a',blade:'#d8dce8'})}
function applyFash(L,F,ln,wcls){if(!F)return;const set=F.set&&SKMAP[F.set];
 if(set){if(L.style==='hood')Object.assign(L,{style:'hair'});const keepW={staffT:L.staffT,orb:L.orb,wood:L.wood,wood2:L.wood2,blade:L.blade};Object.assign(L,set.look);if(set.look.staffT&&WCLS(set.look.staffT)!==wcls)Object.assign(L,keepW);L.staff=set.look.ghost?0:1}
 for(const c of['head','body','back','weapon','aura','off']){const s=F[c]&&SKMAP[F[c]];if(!s)continue;if(c==='weapon'&&WCLS(s.look.staffT)!==wcls)continue;if(c==='off'&&!['sword','acol','merch'].includes(ln))continue;if(c==='head'&&L.style==='hood')L.style='hair';Object.assign(L,RESET[c]||{},s.look)}}
let lookV=0;
function playerLook(){const F=P.fash||(P.fash={});const ln=LINE(P.job),w=P.eq&&P.eq.w&&IT[P.eq.w.id],wt=w&&w.wt;
 const L=baseLook(P.job,P.hair,P.eye,F.body,0);weaponLook(L,wt,ln);applyFash(L,F,ln,clsOfWt(wt,ln));
 if(F.hide)Object.assign(L,{hat:L.hat==='helm'||L.hat==='visor'||L.hat==='crest'||L.hat==='warhelm'?'':L.hat});
 const key=JSON.stringify(L);if(key!==playerLook._k){playerLook._k=key;playerLook._v='P'+(++lookV)}L.id=playerLook._v;return L}
const HSEED=s=>{let h=0;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))|0;return Math.abs(h)};
const GODSETS=()=>SKINS.filter(s=>s.cat==='set'&&s.t>=4),HEADSK=()=>SKINS.filter(s=>s.cat==='head'),BACKS=()=>SKINS.filter(s=>s.cat==='back');
function botLook(b){if(b._nxL&&b._nxJ===b.j)return b._nxL;const sd=HSEED(b.n||'bot'),ln=LINE(b.j),g=b.g||{},w=IT[g.w]||{};
 const L=baseLook(b.j,b.h,null,{hs:sd%6,skin:SKINC[sd%5]},sd);weaponLook(L,w.wt,ln);
 const F={};let rs=sd||7;const rn=()=>{rs=(rs*1103515245+12345)&0x7fffffff;return rs/0x7fffffff};const pk=(cat,f)=>{const L=SKINS.filter(x=>x.cat===cat&&(!x.j||x.j.includes(ln))&&(!f||f(x)));return L.length?L[Math.floor(rn()*L.length)].k:null};
 if(b.tier==='god'){const gs=GODSETS().filter(s=>!s.j||s.j.includes(ln));F.set=gs[sd%gs.length].k;if(rn()<.6)F.aura=pk('aura')}
 else{const vet=b.tier==='vet';if(rn()<(vet?.55:.4))F.set=pk('set',x=>(x.t||0)<(vet?4:3));else{if(rn()<.75)F.head=pk('head',x=>(x.t||0)<4);if(rn()<.55)F.body=pk('body',x=>(x.t||0)<4)}
  if(rn()<(vet?.6:.3))F.back=pk('back',x=>(x.t||0)<4);if(rn()<(vet?.35:.12))F.aura=pk('aura',x=>(x.t||0)<4);if(rn()<.35)F.off=pk('off');for(const k in F)if(!F[k])delete F[k]}
 applyFash(L,F,ln,clsOfWt(w.wt,ln));L.id='B'+sd+b.j;b._nxL=L;b._nxJ=b.j;return L}
const NPCX={shop:{pat:'apron2',pack:'#8a5a2a',pack2:'#5a3a1a',staffT:'ax_axe'},ref:{pat:'apron2',hat:'goggles',hatc:'#5a4a3a',hatc2:'#8a2a1a',staffT:'ax_hammer',orb:'#5a5e6e',blade:'#ffb43a'},job:{hat:'wizhat',hatc:'#2a3a7a',hatc2:'#f0d060',pat:'starp',staffT:'star',orb:'#f0d060'},warp:{style:'hood',pat:'sash',staffT:'crystal',orb:'#9ad8ff'},heal:{pat:'cassock',hatg:'#f0c040',staffT:'hs_wing',orb:'#5ab8f0'},board:{hat:'helm',hatc:'#a8b0c0',hatc2:'#6a6e7e',pat:'plate',staffT:'sp_spear',orb:'#c03030'},story:{style:'bald',beard:'#e8e8f0',pat:'sash',staffT:'branch',orb:'#7af07a'},skin:{hat:'tiara',hatc:'#f06a9a',pat:'heartp',dress:'#c06a9a',dress2:'#8a3a6a',staffT:'umbrella',orb:'#f06a9a'},tower:{hat:'circlet',hatc:'#c070f0',clock:'#c8a040',pat:'sash',staffT:'mg_hourglass',orb:'#c070f0'},craft:{pat:'apron2',tome:'#5ab04a',staffT:'hs_lotus'},forge:{pat:'apron2',beard:'#e8e8e8',style:'bald',staffT:'ax_hammer',orb:'#5a5e6e',blade:'#ffb43a'},casino:{pat:'suit',hat:'cap',hatc:'#1a1a22',hatc2:'#101016',hatg:'#f0c040',staffT:'key',orb:'#f0c040'}};
function npcLook(n){if(n._nxL)return n._nxL;const sd=HSEED(n.n);const L=baseLook('novice',n.h,null,{hs:sd%6,skin:SKINC[sd%5]},sd);Object.assign(L,{top:n.c||'#6a5a4a',arm:lt(n.c||'#6a5a4a'),top2:'#c8a060',pat:''},NPCX[n.a]||{});if(L.dress===true)L.dress=n.c;L.id='N'+sd;n._nxL=L;return L}
// ---- drawing in OR world ----
const SC=2;let RFX=0;const SILC=new WeakMap();
function anim(o,x,y,a){if(a.ride)return{dir:a.rdir||((a.fx||1)>0?'l':'r'),fr:0,mv:false,blink:(gt%4)<.12};if(o===RT._pv)return{dir:'d',fr:0,mv:false,blink:(gt%4)<.12};const s=o._nx||(o._nx={x,y,ph:0,dir:'d',bl:3});const dx=x-s.x,dy=y-s.y,d=Math.hypot(dx,dy);s.x=x;s.y=y;const mv=a.mv||d>.3;
 if(d>.3&&d<60){s.dir=Math.abs(dx)>Math.abs(dy)*.8?(dx>0?'r':'l'):(dy>0?'d':'u');s.ph+=d/SC*.16}else if(!mv&&a.fx!=null&&o._nxIdle)s.dir='d';
 if(!mv&&a.fx!=null&&!(d>.3))s.dir=s.dir==='u'?'u':(a.fx>0?'r':'l');if(!mv&&s.dir!=='u'&&(gt*1000|0)%6000<3000)s.dir='d';
 s.bl-=RT.dt||.016;if(s.bl<-.12)s.bl=2+Math.random()*4;return{dir:s.dir,fr:mv?Math.floor((s.ph/(Math.PI*2))*8)%8:0,mv,blink:s.bl<0}}
const pts=[];let ptT=0;
function emitAura(L,x,y){const a=L.aura;if(!a)return;const r=Math.random,dt=RT.dt||.016,E=(o)=>pts.push(Object.assign({x:x+(r()-.5)*40,y:y-r()*40,vx:0,vy:-20,l:1.2,m:1.2,s:2,c:'#fff'},o));
 if(a==='sakura'&&r()<dt*10)E({c:r()<.5?'#f8b0c8':'#ffd8e4',vx:14,vy:18,y:y-60});if(a==='snow'&&r()<dt*14)E({c:'#ffffff',vy:22,y:y-64,l:2,m:2});if(a==='flame'&&r()<dt*22)E({c:r()<.5?'#ff6a2a':'#ffd060',x:x+(r()-.5)*24,y:y-r()*8,vy:-50,l:.7,m:.7});
 if(a==='star'&&r()<dt*10)E({c:['#fff8c0','#c0e8ff','#ffc0f0'][r()*3|0],vy:-10,s:3});if(a==='shadow'&&r()<dt*12)E({c:'rgba(40,30,60,.7)',x:x+(r()-.5)*20,y:y-2,vy:-14,s:5,l:1.4,m:1.4});
 if(a==='bubble'&&r()<dt*5)E({c:'#bfe8ff',vy:-22,s:4,l:2,m:2,ring:1});if(a==='leaf'&&r()<dt*8)E({c:r()<.5?'#7ac05a':'#c0e070',vx:16,vy:16,y:y-60});if(a==='heart'&&r()<dt*5)E({c:'#ff6a8a',vy:-24,s:4,heart:1});
 if(a==='music'&&r()<dt*4)E({c:['#f0d060','#9ad8ff','#ff9ac8'][r()*3|0],vy:-22,s:4,note:1});if(a==='rainbow'&&r()<dt*24)E({c:`hsl(${(gt*120+r()*60)%360},90%,65%)`,x:x+Math.cos(gt*3)*22,y:y-20+Math.sin(gt*3)*8,vy:-12,l:.9,m:.9,s:3});
 if(a==='lightning'&&r()<dt*6)E({c:'#bfe8ff',x:x+(r()-.5)*30,y:y-20-r()*20,vy:0,l:.15,m:.15,s:3,bolt:1});if(a==='gold'&&r()<dt*6)E({c:'#f0c040',vy:30,y:y-66,s:3,l:1.4,m:1.4});if(a==='holy'&&r()<dt*8)E({c:'rgba(255,240,170,.8)',x:x+(r()-.5)*44,y:y,vy:0,l:1,m:1,beam:20+r()*30})}
function drawPts(){const dt=Math.min(.05,RT.dt||.016);for(let i=pts.length-1;i>=0;i--){const q=pts[i];q.l-=dt;if(q.l<=0){pts.splice(i,1);continue}q.x+=q.vx*dt;q.y+=q.vy*dt;const k=q.l/q.m;cx.globalAlpha=Math.min(1,k*2);
 if(q.beam){cx.globalAlpha=Math.sin((1-k)*Math.PI)*.5;cx.fillStyle=q.c;cx.fillRect(q.x,q.y-q.beam,2,q.beam)}else if(q.ring){cx.strokeStyle=q.c;cx.lineWidth=1.5;cx.beginPath();cx.arc(q.x,q.y,q.s+(1-k)*3,0,7);cx.stroke()}
 else if(q.heart){cx.fillStyle=q.c;cx.fillRect(q.x-4,q.y-2,4,2);cx.fillRect(q.x+2,q.y-2,4,2);cx.fillRect(q.x-4,q.y,10,2);cx.fillRect(q.x-2,q.y+2,6,2);cx.fillRect(q.x,q.y+4,2,2)}
 else if(q.note){cx.fillStyle=q.c;cx.fillRect(q.x,q.y-8,2,10);cx.fillRect(q.x-4,q.y,6,4);cx.fillRect(q.x+2,q.y-8,4,2)}
 else if(q.bolt){cx.strokeStyle=q.c;cx.lineWidth=2;cx.beginPath();cx.moveTo(q.x,q.y);cx.lineTo(q.x+5,q.y-6);cx.lineTo(q.x+1,q.y-8);cx.lineTo(q.x+7,q.y-16);cx.stroke()}
 else{cx.fillStyle=q.c;cx.fillRect(Math.round(q.x),Math.round(q.y),q.s,q.s)}}cx.globalAlpha=1}
function drawChar(o,a,L,x,y,isP){const an=anim(o,x,y,a);if(isP&&o!==RT._pv&&!a._noFx)emitAura(L,x,y);
 const atk=gt-(a.atkT==null?-9:a.atkT)<.18;const c=human(L,an.dir,an.fr,an.mv,{atk,blink:an.blink,wf:Math.floor(gt*(an.mv?6:3))%2});const CH=a.ride?26:c.height,RY=a.ride?(a.rdir?5*SC:Math.round(5*SC+Math.sin(gt*(RT.moving?12:3))*(RT.moving?1.5:.5))):0;
 const sm=cx.imageSmoothingEnabled;cx.imageSmoothingEnabled=false;
 if(a.hurtT!=null&&gt-a.hurtT<.15){cx.globalAlpha=.6}
 if(RFX){const q=.5+.5*Math.sin(gt*4),col=RFX>=10?'#ffd36a':RFX>=9?'#c08aff':'#7ac8ff',sk=col+'|'+(c._sid||(c._sid=Math.random()));let sil=SILC.get(c);if(!sil||sil.k!==col){const[s2,g2]=mk(c.width,c.height);g2.drawImage(c,0,0);g2.globalCompositeOperation='source-in';g2.fillStyle=col;g2.fillRect(0,0,c.width,c.height);sil={c:s2,k:col};SILC.set(c,sil)}const X0=Math.round(x-17*SC),Y0=Math.round(y-30*SC+RY),w2=c.width*SC,h2=CH*SC;cx.save();cx.globalAlpha*=.35+.25*q;for(const[dx,dy]of[[-2,0],[2,0],[0,-2],[0,2],[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]])cx.drawImage(sil.c,0,0,c.width,CH,X0+dx*SC*.8,Y0+dy*SC*.8,w2,h2);cx.globalAlpha=cx.globalAlpha/(.35+.25*q)*(.75+.25*q);for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])cx.drawImage(sil.c,0,0,c.width,CH,X0+dx*SC,Y0+dy*SC,w2,h2);cx.restore()}cx.drawImage(c,0,0,c.width,CH,Math.round(x-17*SC),Math.round(y-30*SC+RY),c.width*SC,CH*SC);cx.globalAlpha=1;cx.imageSmoothingEnabled=sm;
 if(isP&&o!==RT._pv&&gt!==ptT){ptT=gt;drawPts()}return true}
const _dh=drawHero;
drawHero=function(o,spr,a){try{if(P&&P.fashOff)return _dh(o,spr,a);let x=a.x!=null?a.x:o.x,y=a.y!=null?a.y:o.y;
 if(a.aura||a.glow){const c=a.aura||a.glow,a0=cx.globalAlpha,q=.5+.5*Math.sin(gt*3);cx.globalAlpha=a0*(.18+.14*q);el(x,y,20,7,c);cx.globalAlpha=a0}
 let L,isP=false;if(o===RT||o===RT._pv){L=playerLook();isP=true;a.ride=0;a.rdir=null;if(o===RT&&P.mnt&&!P.dead&&MOUNTS[P.mnt])a.ride=1;if(a.ride&&MSPEC[P.mnt]&&NXM.seat){x=NXM.seat.x;y=NXM.seat.y+NXM.b*SC;a.rdir=NXM.dir}}else if(o.j&&JOBS[o.j])L=botLook(o);else if(o.a&&o.n)L=npcLook(o);else return _dh(o,spr,a);
 const gr=a.gear||(isP&&P.eq?{ref:Math.max((P.eq.w&&P.eq.w.r)||0,(P.eq.a&&P.eq.a.r)||0),fx:[]}:null);if(gr&&typeof drawGearBack==='function')drawGearBack(x,y,gr);RFX=gr&&gr.ref>=7?gr.ref:0;drawChar(o,a,L,x,y,isP);RFX=0;if(a.ride&&NXM.head){const sm=cx.imageSmoothingEnabled;cx.imageSmoothingEnabled=false;cx.drawImage(NXM.head.c,NXM.head.x,NXM.head.y,MW*SC,MH*SC);cx.imageSmoothingEnabled=sm}if(gr&&gr.fx&&gr.fx.length&&typeof gearEmit==='function')gearEmit(x,y,gr,gt-(a.atkT||-9)<.15);if(a.fam&&typeof drawFam==='function')drawFam(x,y,a.fx||1,a.fam,o);return true}catch(e){console.error(e);return _dh(o,spr,a)}};
// ---- fashion window ----
let fCat='all',fPage=0;const PER=24;const PVC={};
function preview(s){const F=Object.assign({},P.fash||{});const k=s.k+'|'+P.job+'|'+P.hair+'|'+JSON.stringify(F.body||{});if(PVC[k])return PVC[k];
 const ln=LINE(P.job),w=P.eq&&P.eq.w&&IT[P.eq.w.id],wt=w&&w.wt;const L=baseLook(P.job,P.hair,P.eye,F.body,0);weaponLook(L,wt,ln);
 const F2={body:F.body};F2[s.cat]=s.k;applyFash(L,F2,ln,clsOfWt(wt,ln));if(s.cat==='weapon')Object.assign(L,s.look,{staff:1});L.id='pv'+k;const c=human(L,'d',0,0,{wf:0});return PVC[k]=c.toDataURL()}
function fashHTML(){const F=P.fash||(P.fash={}),ln=LINE(P.job),w=P.eq&&P.eq.w&&IT[P.eq.w.id],wcls=clsOfWt(w&&w.wt,ln);
 const ok=s=>!s.j||s.j.includes(ln)||ln==='novice'&&s.cat!=='weapon';
 const all=SKINS.filter(s=>(fCat==='all'||s.cat===fCat)&&ok(s)&&(s.cat!=='weapon'||WCLS(s.look.staffT)===wcls)),pages=Math.max(1,Math.ceil(all.length/PER));fPage=Math.min(fPage,pages-1);const list=all.slice(fPage*PER,fPage*PER+PER);
 const b=F.body||{};
 return`<div class="nxf"><p class="sub">สกินไม่เพิ่มสเตตัส · ใส่ทับเพื่อความสวย · สาย <b>${(JOBS[ln]||{}).n||'โนวิซ'}</b> · อาวุธสกินต้องตรงกับประเภทอาวุธที่ถืออยู่</p>
 <div class="nxr"><span>ทรงผม</span>${HSTY.map((h,i)=>`<button class="${(b.hs||0)===i?'on':''}" data-a="nxf" data-v="hs:${i}">${h[0]}</button>`).join('')}</div>
 <div class="nxr"><span>สีผิว</span>${SKINC.map((c,i)=>`<button class="sw ${b.skin===c?'on':''}" style="background:${c}" data-a="nxf" data-v="sk:${i}"></button>`).join('')}<button class="${F.hide?'on':''}" data-a="nxf" data-v="hide">ซ่อนหมวกเหล็ก</button><button data-a="nxf" data-v="off">ถอดสกินทั้งหมด</button></div>
 <div class="nxr">${['all',...Object.keys(SKC)].map(k=>`<button class="${fCat===k?'on':''}" data-a="nxf" data-v="cat:${k}">${k==='all'?'ทั้งหมด':SKC[k]}</button>`).join('')}</div>
 <div class="nxg">${list.map(s=>{const on=F[s.cat]===s.k;return`<button class="nxc t${s.t} ${on?'on':''}" data-a="nxf" data-v="w:${s.k}">${on?'<i>ใส่อยู่</i>':''}<img src="${preview(s)}"><b style="color:${TCOL[s.t]}">${s.n}</b><small>${TIERN[s.t]} · ${SKC[s.cat]}</small></button>`}).join('')}</div>
 <div class="nxr" style="justify-content:center"><button data-a="nxf" data-v="pg:-1">◀</button><span>หน้า ${fPage+1}/${pages} · ${all.length} แบบ</span><button data-a="nxf" data-v="pg:1">▶</button></div></div>`}
function fashAct(v){const F=P.fash||(P.fash={});const[c,arg]=v.split(':');F.body=F.body||{};
 if(c==='hs')F.body.hs=+arg;else if(c==='sk')F.body.skin=SKINC[+arg];else if(c==='hide')F.hide=!F.hide;else if(c==='off'){for(const k of['set','head','body2','back','weapon','aura','off'])delete F[k]}
 else if(c==='cat'){fCat=arg;fPage=0}else if(c==='pg')fPage=Math.max(0,fPage+(+arg));
 else if(c==='w'){const s=SKMAP[arg];if(!s)return;if(F[s.cat]===s.k)delete F[s.cat];else{F[s.cat]=s.k;if(s.cat==='set')for(const k of['head','back','weapon'])delete F[k]}}
 for(const k in PVC)if(c==='hs'||c==='sk')delete PVC[k];if(typeof save==='function')save()}
const st=document.createElement('style');st.textContent=`.nxf .sub{margin:0 0 6px}.nxr{display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin:0 0 7px}.nxr span{font-size:12px;color:var(--gold,#d9b46a);margin-right:2px}
.nxr button{padding:5px 9px;border:1px solid var(--line,#5a4a30);border-radius:6px;background:#1c1d22;color:var(--ink,#e8e2d4);font:inherit;font-size:12px}.nxr button.on{background:linear-gradient(#e8c060,#a87a20);color:#1a1208;border-color:#f0d080}
.nxr button.sw{width:26px;height:26px;padding:0}.nxg{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:7px}
.nxc{position:relative;display:flex;flex-direction:column;align-items:center;padding:6px 3px;border:2px solid #3a3242;border-radius:8px;background:radial-gradient(circle at 50% 40%,#2e2638,#121016 75%);color:inherit;font:inherit;text-align:center}
.nxc img{width:92px;height:84px;image-rendering:pixelated}.nxc b{font-size:12px;line-height:1.25}.nxc small{font-size:10.5px;color:#9a8e7a}
.nxc.t3{border-color:#7a4ab8}.nxc.t4{border-color:#c07a2a;background:radial-gradient(circle at 50% 40%,#4a3016,#121016 75%)}.nxc.t5{border-color:#c03030;background:radial-gradient(circle at 50% 40%,#5a1a1a,#121016 75%)}
.nxc.on{border-color:#f0d060;box-shadow:0 0 0 2px #f0d060,0 0 14px rgba(240,208,96,.6)}.nxc i{position:absolute;right:4px;top:4px;background:#f0c040;color:#1a1208;font-size:10px;padding:1px 5px;border-radius:4px;font-style:normal}`;
document.head.appendChild(st);

// ---- town ground restyle (cobble plaza + dirt + lush grass) ----
const _gg=genGround;
genGround=function(i){const G=_gg(i);try{const M=MAPS[i];if(!M.town)return G;const N=G.N,g=G.c.getContext('2d'),im=g.getImageData(0,0,N,N),d=im.data,T=G.T;
 const set=(x,y,c)=>{const q=(y*N+x)*4;d[q]=c[0];d[q+1]=c[1];d[q+2]=c[2];d[q+3]=255};const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
 const ST=['#8a7563','#94806c','#7f6b5a','#9a8670'].map(hx),SH=hx('#6b5848'),HL=hx('#ab9882'),MO=hx('#55443a'),DI=hx('#b9784b'),DI2=hx('#ad6c42'),CR=hx('#9a5a38'),GR=hx('#3e7b36'),GR2=hx('#376f30'),GR3=hx('#4a8c3e'),LF=hx('#5ea548');
 const hh=(x,y,s)=>{let n=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,1442695041))|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
 const vnn=(x,y,s)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),a=hh(xi,yi,s),b=hh(xi+1,yi,s),c=hh(xi,yi+1,s),e=hh(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+e)*u*v};
 const cx0=N/2,cy0=N*.52;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const t=T[y*N+x];if(t>=2)continue;
  if(t===1){const eg=Math.min(x,y,N-1-x,N-1-y);if(eg<N*.09){const r=vnn(x/9,y/9,4);set(x,y,r<.42?GR2:r>.62?GR3:GR);if(hh(x>>2,y>>2,7)<.08&&(x&3)===1&&(y&3)===2)set(x,y,LF);continue}let col=hh(x>>1,y>>1,1)<.18?DI2:DI;if(Math.abs(vnn(x/16,y/16,9)-.5)<.016)col=CR;set(x,y,col);if(hh(x>>2,y>>2,13)<.05&&(x&3)===1&&(y&3)<2)set(x,y,(y&3)?GR:GR3);continue}
  const dx=(x-cx0)/(N*.3),dy=(y-cy0)/(N*.22),n=vnn(x/30,y/30,3);
  if(dx*dx+dy*dy<1+(n-.5)*.6||Math.abs(y-cy0-Math.sin(x/40)*6)<10+n*5){const cs=8,cxx=Math.floor(x/cs),cyy=Math.floor(y/cs);let d1=1e9,d2=1e9,id=0,py=0;
   for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){const gx=cxx+k,gy=cyy+j,qx=(gx+.15+hh(gx,gy,5)*.7)*cs,qy=(gy+.15+hh(gx,gy,6)*.7)*cs,dd=Math.hypot(x-qx,(y-qy)*1.15);if(dd<d1){d2=d1;d1=dd;id=gx*31+gy;py=qy}else if(dd<d2)d2=dd}
   let col=d2-d1<1.3?MO:ST[Math.floor(hh(id,0,8)*4)];if(col!==MO){if(d2-d1<2.6&&y>py)col=SH;else if(y-py<-2.5&&d2-d1<3.2)col=HL}set(x,y,col)}
  else{let col=hh(x>>1,y>>1,1)<.18?DI2:DI;const nn=vnn(x/16,y/16,9);if(Math.abs(nn-.5)<.016)col=CR;set(x,y,col);if(hh(x>>3,y>>3,11)<.3&&(x&7)===3&&(y&7)===4){set(x,y,hx('#82828f'));if(x+1<N)set(x+1,y,hx('#a9a9b6'))}}}
 g.putImageData(im,0,0)}catch(e){console.error(e)}return G};
try{RT.gc={};if(RT.gnd&&P&&P.map!=null){RT.gnd=GND(P.map);if(typeof bakeFlat==='function')bakeFlat()}}catch(e){}



