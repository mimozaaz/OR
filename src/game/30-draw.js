// ================= DRAW =================
function drawLoot(l){const d=IT[l.id],t=d.t;cx.save();cx.translate(l.x,l.y);el(0,0,7,2.5,'rgba(0,0,0,.25)');cx.translate(0,-l.z-5+(l.vz==null?Math.sin(gt*3+l.b)*1.5:0));
 if(t==='zeny'){const n=l.amt>200?3:l.amt>40?2:1;for(let k=0;k<n;k++){const ox=(k-(n-1)/2)*4,oy=-k*1.5;el(ox,oy+1.5,4.5,2.6,'#8a6418');el(ox,oy,4.5,2.6,'#f0c650','#7a5410');el(ox-1.2,oy-.6,1.6,.8,'#fff4c0')}cx.restore();return}
 if(t==='card'){cx.globalAlpha=.22+.12*Math.sin(gt*4);cx.fillStyle='#ff9af0';cx.fillRect(-7,-140,14,140);cx.globalAlpha=1;rr(-6,-9,12,16,2,'#fff6ff','#c050b0');cx.fillStyle='#e070d0';cx.fillRect(-4,-6,8,6)}
 else if(t==='eq'){cx.globalAlpha=.3+.2*Math.sin(gt*4);el(0,0,13,13,'#ffd36a');cx.globalAlpha=1;rr(-6,-6,12,12,3,'#ffe6a0','#a07a20');cx.strokeStyle='#a07a20';cx.lineWidth=2;cx.beginPath();cx.moveTo(-3,3);cx.lineTo(3,-3);cx.stroke()}
 else if(t==='use'){el(0,0,4.5,5.5,d.hp?'#e8453c':d.spr?'#4a8cf0':d.cure?'#4cc35a':'#d8d8d8','#3a2a2a');cx.fillStyle='#8a6a3a';cx.fillRect(-1.5,-8,3,3)}
 else el(0,0,5.5,4.5,l.id.startsWith('ore')?'#b8c8e0':'#d8b888','#5a4a3a');
 cx.restore()}
function drawSt(x,y,st,s=1){if(!st)return;const h=40*s;
 if(st.freeze>gt){cx.globalAlpha=.35;rr(x-14*s,y-h,28*s,h+4,4,'#bfe8ff','#6ab0e0');cx.globalAlpha=1}
 if(st.stun>gt)for(let i=0;i<3;i++){const a=gt*5+i*2.1;label(x+Math.cos(a)*10*s,y-h-4+Math.sin(a)*3,'★','#ffe27a','11px sans-serif')}
 if(st.poison>gt)for(let i=0;i<2;i++){const p=(gt*1.2+i*.5)%1;cx.globalAlpha=1-p;el(x+(i?8:-8)*s,y-h*.6-p*20,2.5,2.5,'#7fe07f');cx.globalAlpha=1}
 if(st.bleed>gt)for(let i=0;i<2;i++){const p=(gt*1.5+i*.5)%1;cx.globalAlpha=1-p;el(x+(i?6:-6)*s,y-h*.5+p*20,2,3,'#d02a2a');cx.globalAlpha=1}
 if(st.burn>gt)for(let i=0;i<3;i++){const p=(gt*2+i*.33)%1;cx.globalAlpha=1-p;el(x+(i-1)*8*s,y-10-p*h*.8,3*(1-p)+1,4*(1-p)+1,'#ff9a4a');cx.globalAlpha=1}}
function ptxt(x,y,s,c,f){cx.font=f;cx.textAlign='center';cx.fillStyle=c;cx.fillText(s,x,y)}
function drawAmb(){const k=AMBK[P.map],dt=RT.dt,nf=night();if(nf>0){const z=RT.z||1,px=(P.x-RT.cx)*z,py=(P.y-20-RT.cy)*z,g=cx.createRadialGradient(px,py,50,px,py,Math.max(W,H)*.65);g.addColorStop(0,'rgba(6,8,24,0)');g.addColorStop(1,`rgba(6,8,24,${.62*nf})`);cx.fillStyle=g;cx.fillRect(0,0,W,H)}
 if(TINT[P.map]){cx.fillStyle=TINT[P.map];cx.fillRect(0,0,W,H)}
 drawWx(MAPS[P.map]);
 for(const a of RT.amb){let vx=0,vy=0;
  if(k==='snow'){vx=Math.sin(gt+a.p)*14;vy=34*a.s}else if(k==='dust'){vx=7;vy=-3}else if(k==='petal'){vx=18;vy=26}else if(k==='pollen'){vx=6;vy=-8}else if(k==='firefly'){vx=Math.sin(gt+a.p)*18;vy=Math.cos(gt*.7+a.p)*14}else if(k==='sand'){vx=260*a.s;vy=20}else if(k==='spark'){vy=-6}else if(k==='fog'){vx=12*a.s}else{vx=Math.sin(gt*2+a.p)*12;vy=-45*a.s}
  a.x=((a.x+vx*dt/W)%1+1)%1;a.y=((a.y+vy*dt/H)%1+1)%1;const x=a.x*W,y=a.y*H;
  if(k==='snow'){cx.globalAlpha=.85;el(x,y,1.7*a.s,1.7*a.s,'#ffffff')}else if(k==='dust'){cx.globalAlpha=.3;el(x,y,1.3*a.s,1.3*a.s,'#d8d0c0')}else if(k==='petal'){cx.globalAlpha=.75;el(x,y,3*a.s,1.8*a.s,'#ffb8d0')}
  else if(k==='pollen'){cx.globalAlpha=.5;el(x,y,1.5*a.s,1.5*a.s,'#fff8c0')}
  else if(k==='firefly'){cx.globalAlpha=.5+.5*Math.sin(gt*3+a.p);el(x,y,6*a.s,6*a.s,'rgba(200,255,120,.25)');el(x,y,1.8,1.8,'#e8ffa0')}
  else if(k==='sand'){cx.globalAlpha=.35;cx.strokeStyle='#f0d8a0';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x-14*a.s,y-1);cx.stroke()}
  else if(k==='spark'){cx.globalAlpha=Math.max(0,Math.sin(gt*2+a.p));el(x,y,1.6*a.s,1.6*a.s,'#bfeaff')}
  else if(k==='fog'){cx.globalAlpha=.07;el(x,y,140*a.s,40*a.s,'#d8d0e8')}
  else{cx.globalAlpha=.8;el(x,y,1.8*a.s,1.8*a.s,'#ffa040')}}
 cx.globalAlpha=1;const g=cx.createRadialGradient(W/2,H*.45,Math.min(W,H)*.35,W/2,H*.45,Math.max(W,H)*.8);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${[4,5,9,11].includes(P.map)?.42:.18})`);cx.fillStyle=g;cx.fillRect(0,0,W,H)}

function el(x,y,rx,ry,f,s){cx.beginPath();cx.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,Math.PI*2);if(f){cx.fillStyle=f;cx.fill()}if(s){cx.strokeStyle=s;cx.lineWidth=1.5;cx.stroke()}}
function rr(x,y,w,h,r,f,s){cx.beginPath();cx.roundRect(x,y,w,h,r);if(f){cx.fillStyle=f;cx.fill()}if(s){cx.strokeStyle=s;cx.lineWidth=1.5;cx.stroke()}}
function poly(p,f,s){cx.beginPath();p.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.closePath();if(f){cx.fillStyle=f;cx.fill()}if(s){cx.strokeStyle=s;cx.lineWidth=1.5;cx.stroke()}}
const shadow=r=>el(0,0,r,r*.35,'rgba(0,0,0,.22)');
function eyes(x,y,sp,c='#ff3a2a'){const a0=cx.globalAlpha;cx.globalAlpha=a0*.35;el(x-sp,y,3.2,2.6,c);el(x+sp,y,3.2,2.6,c);cx.globalAlpha=a0;el(x-sp,y,1.8,1.1,c);el(x+sp,y,1.8,1.1,c)}
function label(x,y,s,c='#fff',f='600 12px Kanit,sans-serif'){cx.font=f;cx.textAlign='center';cx.lineWidth=3;cx.lineJoin='round';cx.strokeStyle='rgba(0,0,0,.75)';cx.strokeText(s,x,y);cx.fillStyle=c;cx.fillText(s,x,y)}
function bar(x,y,w,h,p,c){cx.fillStyle='rgba(0,0,0,.6)';cx.fillRect(x-1,y-1,w+2,h+2);cx.fillStyle=c;cx.fillRect(x,y,w*cl(p,0,1),h)}
function weapon(wt,b,sw,wid,rf){const C=WC[wid]||[],B=C[0],A=C[1]||'#8a6a3a',GL=C[2]||(rf>=7?'#bfe0ff':null);cx.save();cx.translate(wt==='bow'?13:9,-15+b);cx.rotate(sw?-1.5:wt==='bow'?-.1:wt==='staff'||wt==='spear'?.18:.62);cx.lineCap='round';const ln=(x1,y1,x2,y2,c,w)=>{cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke()};
 if(GL){const a0=cx.globalAlpha;cx.globalAlpha=a0*(.28+.12*Math.sin(gt*5));cx.shadowColor=GL;cx.shadowBlur=8;ln(0,0,0,wt==='spear'?-34:wt==='dagger'||wt==='katar'?-13:-24,GL,7);cx.shadowBlur=0;cx.globalAlpha=a0}
 switch(wt){
 case'dagger':ln(0,0,0,-12,B||'#d8dde8',3);ln(0,-1,0,-11,'rgba(255,255,255,.5)',1);ln(-3.5,0,3.5,0,A,2.2);ln(0,0,0,3.5,'#3a2416',2);break;
 case'sword':ln(0,2,0,-25,B||'#e0e6f0',3.8);ln(.8,-1,.8,-23,'rgba(255,255,255,.55)',1);if(wid==='bloods'){for(const[yy,l]of[[-8,3],[-15,2],[-20,2.5]])ln(-1.4,yy,-1.4,yy+l,'#ff2a3a',1.2)}ln(-5.5,0,5.5,0,A,2.6);ln(0,0,0,5,'#3a2416',2.2);el(0,6,1.6,1.6,A);break;
 case'spear':ln(0,10,0,-30,'#7a5a32',2.4);if(wid==='arbiter')for(const sx of[-1,1])poly([[0,-29],[sx*8,-34],[sx*6,-30],[sx*7,-27]],'#ffffff','#a0b8d0');poly([[0,-40],[3.4,-30],[0,-28],[-3.4,-30]],B||'#e0e6f0',shade(B||'#e0e6f0',-.5));ln(-2.5,-28,2.5,-28,A,2);break;
 case'staff':ln(0,9,0,-24,A||'#8a5a2a',3);cx.strokeStyle=A;cx.lineWidth=1.6;cx.beginPath();cx.arc(0,-27,5,Math.PI*.15,Math.PI*.85,true);cx.stroke();el(0,-27,3.6,3.6,B||'#b89aff');el(-1,-28,1.2,1.2,'#fff');break;
 case'bow':cx.strokeStyle=B||'#8a5a2a';cx.lineWidth=2.6;cx.beginPath();cx.arc(-4,-6,13,-1.2,1.2);cx.stroke();cx.strokeStyle=shade(B||'#8a5a2a',.35);cx.lineWidth=1;cx.beginPath();cx.arc(-4,-6,13,-.3,.3);cx.stroke();ln(1,-18,1,6,'rgba(255,255,255,.7)',1);break;
 case'mace':ln(0,5,0,-15,A,3);el(0,-19,5.5,5.5,B||'#a8a8b0',shade(B||'#a8a8b0',-.5));for(const a of[0,1.57,3.14,4.71])poly([[Math.cos(a)*5,-19+Math.sin(a)*5],[Math.cos(a)*8.5,-19+Math.sin(a)*8.5],[Math.cos(a+.5)*5,-19+Math.sin(a+.5)*5]],shade(B||'#a8a8b0',-.2));break;
 case'katar':poly([[-3.2,0],[3.2,0],[1,-17],[-1,-17]],B||'#d8dde8',shade(B||'#d8dde8',-.55));rr(-4,-1,8,4,1,'#3a2a2a');break;
 case'axe':ln(0,7,0,-21,'#7a5a32',3);cx.beginPath();cx.moveTo(0,-21);cx.quadraticCurveTo(13,-19,10,-7);cx.lineTo(0,-12);cx.closePath();cx.fillStyle=B||'#c8ccd4';cx.fill();cx.strokeStyle=shade(B||'#c8ccd4',-.55);cx.lineWidth=1;cx.stroke();cx.strokeStyle='rgba(255,255,255,.6)';cx.beginPath();cx.moveTo(9.5,-17);cx.quadraticCurveTo(11,-12,9.5,-8);cx.stroke();break;}
 cx.restore()}
const GV={shirt:{k:'none'},leath:{k:'leather',c:'#8a5a32'},chain:{k:'chain',c:'#9aa2ae'},plate:{k:'plate',c:'#d0d4de'},dragarm:{k:'plate',c:'#8a2418',gl:'#ff8a2a',sp:1,sc:1},
 cap:{k:'cap',c:'#7a6a4a'},helm:{k:'helm',c:'#c8ccd8'},kingc:{k:'slime',c:'#7a3aa0'},antl:{k:'stag',c:'#e8dcc0'},tricorn:{k:'tricorn',c:'#2a2a36'},
 cloak:{k:'cape',c:'#5a4a3a'},mant:{k:'cape',c:'#8a1f2a',tr:'#e0b860'},pharw:{k:'nemes',c:'#1c1c2a'},oriwing:{k:'wings',c:'#fff4d8',gl:'#ffe08a'},frostfang:{k:'cape',c:'#8ab8d0',fur:'#eef6ff',wolf:1},crring:{k:'orbit',c:'#a8e0ff'},riftcrown:{k:'orbit',c:'#b06aff',fl:1},
 sand:{k:'sand',c:'#8a6a3a'},boot:{k:'boot',c:'#4a2e1a'},buck:{k:'round',c:'#8a5a2a'},ishd:{k:'kite',c:'#b8bcc8'}};
const WC={knife:['#d8dde8','#8a6a3a'],dirk:['#e8eef8','#4a3a2a'],moonk:['#c8d8ff','#4a4a8a','#9ab8ff'],shadk:['#b89aff','#2a1a4a','#a070ff'],
 ssword:['#d8dde8','#a08040'],lsword:['#e8eef8','#c8a040'],ksword:['#f0f4ff','#e0b850','#cfe0ff'],bloods:['#d0303a','#2a1018','#ff4a5a'],
 ispear:['#d8dde8','#8a6a3a'],dspear:['#ff8a4a','#5a2a1a','#ff6a2a'],arbiter:['#e8f6ff','#d0b060','#a0e0ff'],
 wstaff:['#8ac0a0','#8a5a2a'],mstaff:['#b89aff','#6a4a8a','#c8a8ff'],sstaff:['#fff0a0','#3a3a6a','#ffe08a'],aster:['#ffb050','#5a2a3a','#ff9a3a'],prelate:['#fff8d0','#e0c060','#fff0a0'],
 wbow:['#8a5a2a'],ibow:['#9aa2ae'],rbow:['#c8a040'],hbow:['#d0402a','','#ff5a2a'],
 club:['#8a6a3a','#8a6a3a'],smace:['#a8a8b0','#5a4a3a'],lmace:['#fff0b0','#c8a040','#ffe890'],gmace:['#ffe080','#a08040','#fff0a0'],
 katar:['#d8dde8'],nightk:['#6a4aa0','','#9a6aff'],waxe:['#a89a80'],baxe:['#c8ccd4'],maxe:['#9a8a78','','#c0a080'],taxe:['#ff7a30','','#ff5a10']};
function pOpts(w){w=w||wearOf();return{wing:w.wing,ey:P.eye||'#1a1418',c:w.body||JOBS[P.job].c,h:P.hair,mv:RT.moving,dir:RT.face,wt:S.wt,sw:gt-RT.swing<.12,cape:w.cape||null,job:P.job,body:w.body||null,hat:w.hat,aura:w.aura,gear:gearOfP()}}
function dollURL(){const o=pOpts();o.mv=false;o.sw=false;o.dir=1;const r=pixDraw(.85,()=>drawHuman(0,0,o),1,.5);return r.c.toDataURL()}
function gearOfP(){const o={};for(const k in P.eq){const e=P.eq[k];if(e)o[k==='r'?'r_':k]=e.id}o.r=P.eq.w?P.eq.w.r||0:0;return o}
function botGear(j,lv){const J=JOBS[j],pk=(f)=>{const L=Object.keys(IT).filter(id=>{const d=IT[id];return d.t==='eq'&&!d.gen&&(d.lv||1)<=lv&&f(d)}).sort((a,b)=>(IT[b].lv||1)-(IT[a].lv||1));return L[Math.min(L.length-1,RI(0,1))]};
 const g={w:pk(d=>d.s==='w'&&J.w.includes(d.wt)),a:pk(d=>d.s==='a')};if(lv>8)g.f=pk(d=>d.s==='f');if(lv>14&&Math.random()<.75)g.h=pk(d=>d.s==='h');if(lv>22&&Math.random()<.8)g.g=pk(d=>d.s==='g');
 if(['sword','knight','acol','priest','merch','smith'].includes(j)&&!['spear','bow','staff'].includes((IT[g.w]||{}).wt))g.sh=pk(d=>d.s==='sh');g.r=lv>80?RI(5,10):lv>40?RI(0,6):0;return g}
const OUT={novice:{b:'tunic',c1:'#6e5a44',c2:'#463828',pants:'#4a3a2e'},
 sword:{b:'tunic',c1:'#7a2e28',c2:'#4a1a16',plate:'#c0c4d0',pants:'#3a3440',sh:1},
 knight:{b:'plate',c1:'#c8ccd8',c2:'#7a808e',plate:'#dde0e8',pants:'#4a4a56',sh:1,cape:'#8a1f2a',hat:'helm'},
 mage:{b:'robe',c1:'#4a3a7a',c2:'#2a2048',trim:'#e0b860',hat:'pointy',hc:'#3a2c62'},
 wizard:{b:'robe',c1:'#2c2a5a',c2:'#16142e',trim:'#f0c860',hat:'pointy',hc:'#221e4a',cape:'#4a1c6a'},
 archer:{b:'vest',c1:'#4a6438',c2:'#2a3a20',pants:'#5a4a36',hat:'hood',hc:'#3e5430'},
 hunter:{b:'vest',c1:'#46683a',c2:'#24401e',pants:'#4a3a2a',hat:'hood',hc:'#38582e',fur:1,cape:'#5a4428'},
 acol:{b:'robe',c1:'#d8d2c4',c2:'#9a9284',trim:'#4a7ad0',pants:'#4a3a2e'},
 priest:{b:'robe',c1:'#e4ddcc',c2:'#a8a08a',trim:'#e0b860',hat:'mitre',hc:'#faf6ea',cape:'#c89a40'},
 thief:{b:'vest',c1:'#565a6c',c2:'#2a2e3a',pants:'#2a2a32',scarf:'#a03030'},
 assassin:{b:'vest',c1:'#3a2e4a',c2:'#16121e',pants:'#1a1622',scarf:'#6a1a40',mask:1,cape:'#2a1a36'},
 merch:{b:'apron',c1:'#8a5e34',c2:'#5a3c20',apron:'#e0d0a8',pants:'#4a3a2e',hat:'cap',hc:'#6e4a2a'},
 smith:{b:'apron',c1:'#8a5430',c2:'#4a2a16',apron:'#6a584a',pants:'#3a2e26',goggle:1,sh:1,plate:'#8a8478'}};
const NJ={shop:'merch',ref:'smith',job:'wizard',warp:'mage',heal:'acol',board:'knight',story:'priest',skin:'assassin'};
function lgr(x0,y0,x1,y1,a,b){const g=cx.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function drawHuman(x,y,o){const{c='#8a6a48',h='#3a2a20',mv,dir=1,s=1,wt,sw,skin='#e2bc98',ey='#1a1418',horn,ns,hat,aura,sit,job,body}=o,G=o.gear||{},GR=GV[G.r_],GA=GV[G.a],GH=GV[G.h],GG=GV[G.g],GF=GV[G.f],GS=GV[G.sh];
 const O=OUT[job]||{b:'tunic',c1:c,c2:shade(c,-.38),pants:'#3a3040'},c1=body||O.c1,c2=body?shade(body,-.42):O.c2,cape=o.cape||(GG&&GG.k==='cape'?GG.c:GG?null:O.cape),trim=O.trim||shade(c1,.4),ol=shade(c2,-.55);
 cx.save();cx.translate(x,y);cx.scale(s,s);
 if(aura){const a0=cx.globalAlpha,q=.5+.5*Math.sin(gt*3);cx.globalAlpha=a0*(.22+.15*q);el(0,0,18,7,aura);cx.globalAlpha=a0*.8;for(let i=0;i<3;i++){const t=(gt*.8+i/3)%1;el(Math.sin(i*2.1+gt)*10,-t*48,1.6,1.6,aura)}cx.globalAlpha=a0}
 if(!ns)shadow(10);cx.scale(dir,1);if(sit)cx.translate(0,6);
 const b=mv?-Math.abs(Math.sin(gt*11))*1.8:Math.sin(gt*2.5)*.6,lw=mv?Math.sin(gt*11)*3:0,robe=O.b==='robe';
 const WG=o.wing?{c:o.wing.c,gl:o.wing.gl||shade(o.wing.c,.3),sh:o.wing.sh}:(GG&&GG.k==='wings'?GG:null);
 if(WG&&WG.sh==='bat'){const f=Math.sin(gt*5)*.18;for(const sx of[-1,1]){cx.save();cx.translate(-2,-31+b);cx.scale(sx*1.3,1.3);cx.rotate(-.25+f);cx.fillStyle=lgr(0,-14,18,4,shade(WG.c,.25),WG.c);cx.beginPath();cx.moveTo(0,0);cx.lineTo(6,-12);cx.lineTo(20,-15);cx.quadraticCurveTo(17,-9,19,-4);cx.quadraticCurveTo(14,-6,13,0);cx.quadraticCurveTo(9,-3,7,3);cx.quadraticCurveTo(4,0,0,3);cx.closePath();cx.fill();cx.strokeStyle=shade(WG.c,-.5);cx.lineWidth=.9;cx.stroke();cx.strokeStyle=shade(WG.c,.45);cx.beginPath();cx.moveTo(6,-12);cx.lineTo(13,0);cx.moveTo(6,-12);cx.lineTo(19,-4);cx.stroke();cx.restore()}}
 else if(WG){const f=Math.sin(gt*4)*.15,a0=cx.globalAlpha;cx.globalAlpha=a0*(.5+.2*Math.sin(gt*3));el(-4,-29+b,16,12,WG.gl);cx.globalAlpha=a0;for(const sx of[-1,1]){cx.save();cx.translate(-2,-31+b);cx.scale(sx*1.35,1.35);cx.rotate(-.45+f);cx.fillStyle=lgr(0,-14,16,0,'#ffffff',WG.c);cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(6,-18,20,-16);cx.quadraticCurveTo(16,-9,18,-5);cx.quadraticCurveTo(12,-3,14,2);cx.quadraticCurveTo(6,2,0,3);cx.fill();cx.strokeStyle='#c8a860';cx.lineWidth=.8;cx.stroke();cx.restore()}}
 if(cape){cx.fillStyle=lgr(-10,-32,6,0,shade(cape,.08),shade(cape,-.4));cx.beginPath();cx.moveTo(-7,-32+b);cx.lineTo(5,-32+b);cx.lineTo(6,-2);cx.quadraticCurveTo(-3,1+(mv?Math.sin(gt*11):0),-13-(mv?3:0),-4);cx.closePath();cx.fill();cx.strokeStyle=shade(cape,-.6);cx.lineWidth=1;cx.stroke()}
 if(O.scarf){cx.fillStyle=O.scarf;cx.beginPath();cx.moveTo(-4,-34+b);cx.quadraticCurveTo(-12,-33+b,-16-(mv?3:0),-27+Math.sin(gt*8)*2);cx.lineTo(-14,-25);cx.quadraticCurveTo(-10,-30+b,-3,-31+b);cx.fill()}
 if(sit){cx.fillStyle=O.pants||'#3a3040';cx.fillRect(-6,-6,13,4)}
 else if(robe){rr(-6.5,-3.5,5.5,3.5,1.2,'#3a2416');rr(1,-3.5,5.5,3.5,1.2,'#3a2416');cx.fillStyle=lgr(-9,0,9,0,shade(c1,.12),c2);cx.beginPath();cx.moveTo(-8,-22+b);cx.lineTo(8,-22+b);cx.lineTo(10+lw*.3,-2);cx.lineTo(-10+lw*.3,-2);cx.closePath();cx.fill();cx.strokeStyle=ol;cx.lineWidth=1;cx.stroke();cx.fillStyle=trim;cx.fillRect(-10+lw*.3,-4.5,20,2);cx.fillRect(-1,-22+b,2,18)}
 else{cx.fillStyle=O.pants||'#3a3040';cx.fillStyle=lgr(-5,0,5,0,shade(O.pants||'#3a3040',.12),shade(O.pants||'#3a3040',-.25));cx.fillRect(-5,-19+lw*.5,4,16-lw*.5);cx.fillRect(1,-19-lw*.5,4,16+lw*.5);const fc=GF?GF.c:'#3a2416';if(GF&&GF.k==='boot'){rr(-6,-10+lw*.5,5.5,10-lw*.5,1.5,lgr(-6,0,0,0,shade(fc,.2),fc));rr(.5,-10-lw*.5,5.5,10+lw*.5,1.5,lgr(0,0,6,0,shade(fc,.2),fc));cx.fillStyle=shade(fc,.4);cx.fillRect(-6,-10+lw*.5,5.5,1.4);cx.fillRect(.5,-10-lw*.5,5.5,1.4)}else if(GF){cx.fillStyle=skin;cx.fillRect(-5.5,-3.5,4.5,2);cx.fillRect(1,-3.5,4.5,2);rr(-6.5,-1.8,6.5,2,1,fc);rr(.5,-1.8,6.5,2,1,fc);cx.fillStyle=fc;cx.fillRect(-4,-4,1,2.5);cx.fillRect(3,-4,1,2.5)}else{rr(-6,-4.5,5.5,4.5,1.5,'#3a2416');rr(.5,-4.5,5.5,4.5,1.5,'#3a2416');cx.fillStyle='#5a3a24';cx.fillRect(-5.5,-4.5,4.5,1);cx.fillRect(1,-4.5,4.5,1)}}
 cx.save();cx.translate(0,-7);
 rr(-11,-26+b,4,12,1.8,lgr(-11,0,-7,0,shade(c1,.05),shade(c2,-.15)),ol);rr(7,-26+b,4,12,1.8,lgr(7,0,11,0,shade(c1,.1),c2),ol);
 rr(-8,-27+b,16,15,3.5,lgr(-8,0,8,0,shade(c1,.18),c2),ol);
 if(O.b==='tunic'){cx.fillStyle=shade(c2,-.35);cx.fillRect(-8,-15.5+b,16,2.2);cx.fillStyle='#e0b860';cx.fillRect(-1.2,-16+b,2.4,3)}
 if(O.b==='vest'){cx.fillStyle='#e8dcc0';cx.fillRect(-2.2,-26+b,4.4,11);cx.fillStyle=shade(c2,-.3);cx.fillRect(-8,-15.5+b,16,2.2)}
 if(O.b==='plate'){rr(-6.5,-26+b,13,10,4,lgr(-6,-26,6,-16,shade(O.plate,.25),shade(O.plate,-.3)),shade(O.plate,-.55));cx.fillStyle='rgba(255,255,255,.55)';cx.fillRect(-4,-24+b,2,5);cx.fillStyle=shade(c2,-.3);cx.fillRect(-8,-15.5+b,16,2.2)}
 if(robe){cx.fillStyle=trim;cx.fillRect(-1,-27+b,2,12);cx.fillRect(-6,-27+b,12,1.6)}
 if(O.b==='apron'){rr(-6,-23+b,12,12,2,lgr(-6,0,6,0,shade(O.apron,.12),shade(O.apron,-.2)),shade(O.apron,-.5));cx.fillStyle=shade(O.apron,-.45);cx.fillRect(-5,-27+b,1.2,4);cx.fillRect(3.8,-27+b,1.2,4)}
 if(GA&&GA.k!=='none'){const ac=GA.c;
  if(GA.k==='leather'){rr(-7.5,-26.5+b,15,12,4,lgr(-7,0,7,0,shade(ac,.2),shade(ac,-.3)),shade(ac,-.6));cx.fillStyle=shade(ac,-.45);cx.fillRect(-.6,-26+b,1.2,11);for(let k=0;k<4;k++){cx.fillStyle=shade(ac,.35);cx.fillRect(-2.2,-24.5+b+k*2.6,1.2,.9);cx.fillRect(1,-24.5+b+k*2.6,1.2,.9)}cx.fillStyle='#3a2416';cx.fillRect(-8,-15.8+b,16,2.4);cx.fillStyle='#c8a040';cx.fillRect(-1.4,-16+b,2.8,2.8);cx.fillStyle=shade(ac,-.4);cx.beginPath();cx.moveTo(-7,-26+b);cx.lineTo(-5,-26+b);cx.lineTo(6,-16+b);cx.lineTo(4,-16+b);cx.fill()}
  else if(GA.k==='chain'){rr(-7.8,-26.5+b,15.6,13.5,4.5,lgr(-7,0,7,0,shade(ac,.2),shade(ac,-.35)),shade(ac,-.6));for(let yy=0;yy<5;yy++)for(let xx=0;xx<6;xx++){cx.fillStyle=(xx+yy)%2?shade(ac,-.4):shade(ac,.4);cx.fillRect(-6.5+xx*2.3+(yy%2)*1.1,-25+b+yy*2.3,1,1)}cx.fillStyle='#4a3a2a';cx.fillRect(-8,-14.5+b,16,2.2);rr(-7,-14+b,14,4,1.5,shade(ac,-.15))}
  else if(GA.k==='plate'){rr(-7.8,-26.5+b,15.6,14,4.5,lgr(-7,-26,7,-13,shade(ac,.35),shade(ac,-.35)),shade(ac,-.65));cx.fillStyle=shade(ac,-.35);cx.fillRect(-.5,-26+b,1,11);cx.fillStyle='rgba(255,255,255,.6)';cx.fillRect(-5,-24.5+b,2,6);cx.fillStyle=shade(ac,-.2);cx.fillRect(-7,-17.5+b,14,1.2);rr(-6.5,-15+b,13,4,1.2,lgr(0,-15,0,-11,shade(ac,.15),shade(ac,-.4)),shade(ac,-.65));
   if(GA.sc){for(let yy=0;yy<4;yy++)for(let xx=0;xx<4;xx++){const px=-5.5+xx*3.4+(yy%2)*1.7,py=-24.5+b+yy*2.6;cx.fillStyle=shade(ac,-.35);cx.beginPath();cx.arc(px,py,1.7,0,Math.PI);cx.fill();cx.fillStyle=shade(ac,.3);cx.fillRect(px-.6,py+.2,1.2,.6)}}
   if(GA.gl){const a0=cx.globalAlpha;cx.globalAlpha=a0*(.6+.3*Math.sin(gt*4));cx.fillStyle=GA.gl;cx.fillRect(-1.2,-23+b,2.4,4);cx.fillRect(-4,-19+b,8,1);cx.globalAlpha=a0}}
  const pc=GA.k==='leather'?shade(ac,-.1):ac;el(-8.5,-24.5+b,5,3.8,lgr(-12,-28,-4,-21,shade(pc,.35),shade(pc,-.3)),shade(pc,-.6));el(8.5,-24.5+b,5,3.8,lgr(4,-28,12,-21,shade(pc,.25),shade(pc,-.4)),shade(pc,-.6));
  if(GA.sp){poly([[-11,-26+b],[-13,-31+b],[-8,-27.5+b]],'#e8d8c0','#3a1a10');poly([[11,-26+b],[13,-31+b],[8,-27.5+b]],'#e8d8c0','#3a1a10')}}
 if(GG&&GG.k==='nemes'){cx.fillStyle='#e0b040';cx.beginPath();cx.moveTo(-10,-25.5+b);cx.quadraticCurveTo(0,-20+b,10,-25.5+b);cx.lineTo(9,-22.5+b);cx.quadraticCurveTo(0,-17+b,-9,-22.5+b);cx.closePath();cx.fill();cx.strokeStyle='#2a4a9a';cx.lineWidth=1.1;cx.beginPath();cx.moveTo(-9.5,-24.3+b);cx.quadraticCurveTo(0,-19+b,9.5,-24.3+b);cx.stroke();for(const px of[-6,-2,2,6]){el(px,-21.5+b+(Math.abs(px)<3?1.5:0),1,1,'#c02a2a')}}
 if(GG&&GG.k==='wrap'){cx.fillStyle=GG.c;for(let k=0;k<3;k++){cx.save();cx.translate(0,-25+b+k*4);cx.rotate(-.35);cx.fillRect(-9,0,18,1.8);cx.restore()}cx.fillStyle=shade(GG.c,-.25);cx.fillRect(-12,-24+b,3,12)}
 if(GG&&GG.fur)el(0,-26.5+b,9,3.2,GG.fur,'#6a8aa0');
 if(GG&&GG.wolf){cx.save();cx.translate(-7,-27+b);el(0,0,5.2,4.4,lgr(-5,-4,5,4,'#f4fbff','#9ac0d8'),'#3a5a70');poly([[-4,-2],[-5,-8],[-1,-4]],'#dcecf6','#3a5a70');poly([[1,-4],[2.5,-8.5],[4,-2.5]],'#dcecf6','#3a5a70');el(-4.5,2,3.2,2,'#e8f4fc','#3a5a70');el(-7,1.6,1,1,'#1a2a3a');cx.fillStyle='#5ad0ff';cx.fillRect(-2.6,-1.4,1.6,1);poly([[-5,3.6],[-4.4,5.6],[-3.6,3.6]],'#ffffff');cx.restore()}
 if(GG&&GG.tr){cx.fillStyle=GG.tr;cx.fillRect(-7,-27.5+b,14,1.6);el(0,-26.5+b,1.8,1.8,GG.tr)}
 if(O.sh&&!(GA&&GA.k!=='none')){const pc=O.plate||'#b8bcc8';el(-8,-24.5+b,4.8,3.6,lgr(-12,-28,-4,-21,shade(pc,.3),shade(pc,-.3)),shade(pc,-.55));el(8,-24.5+b,4.8,3.6,lgr(4,-28,12,-21,shade(pc,.2),shade(pc,-.4)),shade(pc,-.55))}
 if(O.fur)el(0,-26.5+b,8.5,3,'#d8c8a8','#7a6a4a');
 el(-9,-15+b,2.4,2.4,skin,shade(skin,-.4));el(9,-16+b,2.4,2.4,skin,shade(skin,-.4));
 if(GS&&!sit){const sc=GS.c;if(GS.k==='round'){el(-9,-16+b,6,6.5,lgr(-14,-22,-4,-10,shade(sc,.25),shade(sc,-.35)),'#2a1a0e');el(-9,-16+b,4.2,4.6,null,'#c8a040');el(-9,-16+b,1.6,1.6,'#d8c070')}else{cx.fillStyle=lgr(-15,-22,-3,-8,shade(sc,.35),shade(sc,-.35));cx.beginPath();cx.moveTo(-15,-23+b);cx.lineTo(-3,-23+b);cx.lineTo(-3,-14+b);cx.quadraticCurveTo(-5,-7+b,-9,-5+b);cx.quadraticCurveTo(-13,-7+b,-15,-14+b);cx.closePath();cx.fill();cx.strokeStyle='#2a2e38';cx.lineWidth=1;cx.stroke();cx.fillStyle='#8a1f2a';cx.fillRect(-10,-21+b,2,12);cx.fillRect(-13,-17+b,8,2)}}
 cx.save();cx.translate(0,-27+b);cx.scale(.72,.72);cx.translate(0,27-b);
 const hy=-36+b,sg=cx.createRadialGradient(-3,hy-3,2,0,hy,11);sg.addColorStop(0,shade(skin,.12));sg.addColorStop(1,shade(skin,-.12));el(0,hy,9.6,10.6,sg,shade(skin,-.42));poly([[-8,hy+3],[8.6,hy+3],[5,hy+10.5],[-3,hy+10.5]],shade(skin,-.06));
 const GHk=hat?null:GH&&GH.k,jh=hat||GHk?null:O.hat,hood=jh==='hood',helm=jh==='helm';
 if(!hood&&!helm&&GHk!=='helm'){cx.fillStyle=lgr(0,hy-10,0,hy+2,shade(h,.18),shade(h,-.2));cx.beginPath();cx.ellipse(0,hy-3,11.5,9,0,Math.PI,0);cx.fill();cx.fillRect(-11.5,hy-4,4,11);el(-3,hy-4,7.5,4,h);el(5,hy-3.5,4.5,3.5,h);cx.fillStyle=shade(h,.35);cx.fillRect(-6,hy-10,5,1.5)}
 for(const ex of[4.8,-1.2]){cx.fillStyle='#f0e8e0';cx.fillRect(ex-1.8,hy+.6,3.6,2.4);el(ex+.3,hy+1.8,1.3,1.5,ey);cx.fillStyle=shade(h,-.35);cx.fillRect(ex-2.4,hy-1.6,4.6,1.4)}cx.fillStyle=shade(skin,-.22);cx.fillRect(8,hy+2,1.6,3.2);cx.fillStyle=shade(skin,-.3);cx.fillRect(-9,hy+5,3,4)
 if(O.mask)rr(-9,hy+4,19,6,2,'#1a1622');else{cx.fillStyle=shade(skin,-.45);cx.fillRect(1.6,hy+6.6,3.4,.9)}
 if(O.goggle&&!hat){rr(-9,hy-7,18,3,1.5,'#3a3a40');el(-2,hy-5.5,2.2,2.2,'#8ad0ff','#222');el(4.5,hy-5.5,2.2,2.2,'#8ad0ff','#222')}
 if(horn){poly([[-6,hy-6],[-9,hy-15],[-3,hy-8]],horn);poly([[4,hy-7],[6,hy-16],[8,hy-6]],horn)}
 if(jh){const hc=O.hc||c1;
  if(jh==='pointy'){el(0,hy-7,15,3.6,shade(hc,-.15),shade(hc,-.55));cx.fillStyle=lgr(-8,0,8,0,shade(hc,.15),shade(hc,-.3));cx.beginPath();cx.moveTo(-8,hy-8);cx.quadraticCurveTo(-3,hy-22,6,hy-28);cx.lineTo(8.5,hy-23);cx.quadraticCurveTo(4,hy-17,8,hy-8);cx.closePath();cx.fill();cx.strokeStyle=shade(hc,-.6);cx.lineWidth=1;cx.stroke();cx.fillStyle=trim;cx.fillRect(-8,hy-10,16,2)}
  else if(hood){cx.fillStyle=lgr(-12,0,12,0,shade(hc,.12),shade(hc,-.35));cx.beginPath();cx.ellipse(0,hy-1,12.5,12,0,Math.PI*.9,Math.PI*2.1);cx.fill();cx.fillRect(-12.5,hy-1,4.5,13);cx.beginPath();cx.moveTo(-11,hy-8);cx.lineTo(-18,hy+1);cx.lineTo(-10,hy+3);cx.fill();cx.fillStyle=h;el(-2,hy-4,6,2.6,h);el(5,hy-3.6,4,2.4,h)}
  else if(jh==='cap'){el(0,hy-8,10.5,4.5,lgr(0,hy-12,0,hy-4,shade(hc,.15),shade(hc,-.25)),shade(hc,-.55));el(6,hy-6,7,2,shade(hc,-.25))}
  else if(jh==='mitre'){cx.fillStyle=lgr(-7,0,7,0,'#ffffff',shade(hc,-.2));cx.beginPath();cx.moveTo(-7.5,hy-7);cx.lineTo(0,hy-25);cx.lineTo(7.5,hy-7);cx.closePath();cx.fill();cx.strokeStyle='#8a7a5a';cx.lineWidth=1;cx.stroke();cx.fillStyle=trim;cx.fillRect(-.9,hy-21,1.8,14);cx.fillRect(-4,hy-15,8,1.8);cx.fillStyle=h;el(-3,hy-5,6,2.6,h);el(5,hy-4.6,4,2.4,h)}
  else if(helm){const st='#c8ccd8';cx.fillStyle=lgr(-12,0,12,0,'#eef0f6','#6a707e');cx.beginPath();cx.ellipse(0,hy-1,12,12,0,Math.PI,0);cx.fill();cx.fillRect(-12,hy-1,3.5,9);cx.fillRect(8.5,hy-1,3.5,8);cx.strokeStyle='#3a3e48';cx.lineWidth=1;cx.stroke();cx.fillStyle='#8a909e';cx.fillRect(-.8,hy-1,1.6,5);el(-3,hy-15,3,6,'#c02a2a','#6a1010')}}
 if(GHk==='slime'){const hc=GH.c,wob=Math.sin(gt*3)*.6;cx.fillStyle=lgr(0,hy-20,0,hy,shade(hc,.35),shade(hc,-.25));cx.beginPath();cx.moveTo(-12.5,hy-1);cx.quadraticCurveTo(-13,hy-17-wob,0,hy-18-wob);cx.quadraticCurveTo(13,hy-17-wob,12.5,hy-1);cx.quadraticCurveTo(11,hy+3,9.5,hy-1);cx.quadraticCurveTo(7,hy-4,4,hy-3);cx.quadraticCurveTo(1,hy+1,-2,hy-3);cx.quadraticCurveTo(-6,hy-4,-8,hy+0);cx.quadraticCurveTo(-11,hy+5,-12.5,hy-1);cx.closePath();cx.fill();cx.strokeStyle=shade(hc,-.6);cx.lineWidth=1;cx.stroke();el(-5,hy-12,3,2,'rgba(255,255,255,.45)');el(-2,hy-9,1.6,2,'#1a0a22');el(4,hy-9,1.6,2,'#1a0a22');el(-1.6,hy-9.6,.6,.6,'#fff');el(4.4,hy-9.6,.6,.6,'#fff');cx.fillStyle='#e8c050';cx.beginPath();cx.moveTo(-5,hy-17);cx.lineTo(-5,hy-22);cx.lineTo(-2.5,hy-19.5);cx.lineTo(0,hy-23);cx.lineTo(2.5,hy-19.5);cx.lineTo(5,hy-22);cx.lineTo(5,hy-17);cx.closePath();cx.fill();cx.strokeStyle='#6a4a10';cx.stroke();el(0,hy-19,1,1,'#ff4a8a')}
 else if(GHk==='stag'){const hc=GH.c;for(const sx of[-1,1]){cx.save();cx.scale(sx,1);cx.strokeStyle='#d8ccb0';cx.lineWidth=2.6;cx.lineCap='round';cx.beginPath();cx.moveTo(5,hy-8);cx.quadraticCurveTo(11,hy-15,10,hy-25);cx.moveTo(9.4,hy-15);cx.lineTo(16,hy-19);cx.moveTo(10.2,hy-20);cx.lineTo(5,hy-25);cx.moveTo(14,hy-18);cx.lineTo(17,hy-24);cx.stroke();cx.restore()}cx.fillStyle=lgr(0,hy-12,0,hy+3,'#f0e8d4','#b8ac90');cx.beginPath();cx.ellipse(0,hy-4,11.5,9,0,Math.PI,0);cx.lineTo(10,hy+2);cx.quadraticCurveTo(5,hy+4,1,hy+1.5);cx.quadraticCurveTo(-4,hy+4,-11.5,hy-4);cx.fill();cx.strokeStyle='#5a4a30';cx.lineWidth=1;cx.stroke();el(-1,hy-2,2.6,2.2,'#1a0e08');el(5.4,hy-2,2.4,2.2,'#1a0e08');el(-1,hy-2,.8,.8,'#7aff9a');el(5.4,hy-2,.8,.8,'#7aff9a');cx.strokeStyle='#8a7a5a';cx.beginPath();cx.moveTo(2,hy-12);cx.lineTo(3,hy-6);cx.stroke()}
 if(GHk&&GHk!=='slime'&&GHk!=='stag'){const hc=GH.c;
  if(GHk==='cap'){el(0,hy-8,10.8,4.8,lgr(0,hy-13,0,hy-4,shade(hc,.2),shade(hc,-.25)),shade(hc,-.6));el(6.5,hy-5.8,6.5,1.8,shade(hc,-.3));cx.fillStyle=shade(hc,.4);cx.fillRect(-6,hy-11,6,1.2)}
  else if(GHk==='helm'){cx.fillStyle=lgr(-12,0,12,0,'#f2f4fa','#5a606e');cx.beginPath();cx.ellipse(0,hy-1.5,12,12,0,Math.PI,0);cx.fill();cx.fillRect(-12,hy-1.5,3.5,9);cx.fillRect(8.5,hy-1.5,3.5,6);cx.strokeStyle='#2a2e38';cx.lineWidth=1;cx.stroke();cx.fillStyle='#8a909e';cx.fillRect(-12,hy-2.5,24,2);cx.fillRect(-.8,hy-1,1.6,5);cx.fillStyle='rgba(255,255,255,.7)';cx.fillRect(-6,hy-11,4,1.5)}
  else if(GHk==='crown'){cx.fillStyle=lgr(0,hy-16,0,hy-8,'#fff0a0','#b08830');cx.beginPath();cx.moveTo(-8,hy-8);cx.lineTo(-8,hy-14);cx.lineTo(-4,hy-11);cx.lineTo(0,hy-17);cx.lineTo(4,hy-11);cx.lineTo(8,hy-14);cx.lineTo(8,hy-8);cx.closePath();cx.fill();cx.strokeStyle='#5a4010';cx.lineWidth=.8;cx.stroke();el(0,hy-11,1.8,1.8,hc);el(-5,hy-10,1.2,1.2,hc);el(5,hy-10,1.2,1.2,hc)}
  else if(GHk==='antler'){for(const sx of[-1,1]){cx.save();cx.scale(sx,1);cx.strokeStyle=hc;cx.lineWidth=2.4;cx.lineCap='round';cx.beginPath();cx.moveTo(5,hy-8);cx.quadraticCurveTo(10,hy-14,9,hy-22);cx.moveTo(8.5,hy-14);cx.lineTo(14,hy-17);cx.moveTo(9.3,hy-18);cx.lineTo(5,hy-22);cx.stroke();cx.restore()}rr(-9,hy-9,18,2.4,1,'#5a3a24')}
  else if(GHk==='tricorn'){cx.fillStyle=lgr(0,hy-16,0,hy-6,shade(hc,.3),hc);cx.beginPath();cx.moveTo(-15,hy-6);cx.quadraticCurveTo(-8,hy-9,-7,hy-15);cx.quadraticCurveTo(0,hy-19,7,hy-15);cx.quadraticCurveTo(8,hy-9,15,hy-6);cx.quadraticCurveTo(0,hy-3,-15,hy-6);cx.fill();cx.strokeStyle='#d0a840';cx.lineWidth=1;cx.stroke();el(0,hy-12,2.6,2.2,'#e8e4d8');cx.fillStyle='#1a1a22';cx.fillRect(-1.4,hy-12.6,1,1);cx.fillRect(.5,hy-12.6,1,1);cx.fillStyle='#e8e4d8';cx.fillRect(-1.6,hy-10.4,3.2,.8);cx.strokeStyle='#3a7a4a';cx.lineWidth=1.2;for(const px of[-13,-9,11]){cx.beginPath();cx.moveTo(px,hy-6);cx.quadraticCurveTo(px+Math.sin(gt*2+px)*2,hy-1,px-1,hy+4);cx.stroke()}for(const[px,py]of[[-6,hy-14],[6,hy-13],[9,hy-8]])el(px,py,1,1,'#b8b0a0')}}
 if(hat)drawHat(hat,b-2);
 cx.restore();
 if(wt)weapon(wt,b,sw,G.w,G.r||0);
 if(GR&&GR.k==='orbit'){for(let k=0;k<3;k++){const a=gt*1.6+k*2.09,ox=Math.cos(a)*14,oy=-20+b+Math.sin(a)*4-k*3;if(GR.fl){const a0=cx.globalAlpha;cx.globalAlpha=a0*.8;el(ox,oy,2,3,GR.c);el(ox,oy-2.4,1.2,1.8,'#e8c8ff');cx.globalAlpha=a0}else poly([[ox,oy-4],[ox+2,oy],[ox,oy+3],[ox-2,oy]],GR.c,'#2a5a7a')}}
 cx.restore();
 cx.restore()}
function drawHat(t,b){const c=t.c,k=shade(c,-.45);
 if(t.sh==='hood'){cx.fillStyle=c;cx.beginPath();cx.ellipse(0,-36+b,12,12,0,Math.PI*.95,Math.PI*2.05);cx.fill();cx.fillRect(-12,-36+b,4,12)}
 else if(t.sh==='horn'){poly([[-6,-42+b],[-12,-55+b],[-3,-44+b]],c,k);poly([[4,-44+b],[10,-56+b],[7,-42+b]],c,k)}
 else if(t.sh==='crown')poly([[-8,-43+b],[-8,-50+b],[-4,-46+b],[0,-52+b],[4,-46+b],[8,-50+b],[8,-43+b]],c,k);
 else if(t.sh==='mask'){cx.fillStyle=c;cx.fillRect(-9,-35+b,19,4.5);cx.fillStyle='#ff3a2a';cx.fillRect(3.5,-34+b,2,2);cx.fillRect(-2.5,-34+b,2,2)}
 else if(t.sh==='halo'){const a0=cx.globalAlpha;cx.globalAlpha=a0*.85;cx.strokeStyle=c;cx.lineWidth=2;cx.beginPath();cx.ellipse(0,-50+b+Math.sin(gt*2),8,2.8,0,0,7);cx.stroke();cx.globalAlpha=a0}
 else if(t.sh==='ears'){el(-5,-50+b,3.2,9,'#ffffff','#c8b8c0');el(5,-51+b,3.2,9,'#ffffff','#c8b8c0');el(-5,-50+b,1.5,6,'#f4a8b8');el(5,-51+b,1.5,6,'#f4a8b8')}
 else if(t.sh==='slime'){el(0,-45+b,10,6.5,c,k);el(-3,-48+b,3.5,1.8,'rgba(255,255,255,.6)');el(3,-45+b,.9,1.3,'#2a1a20');el(-1,-45+b,.9,1.3,'#2a1a20')}
 else if(t.sh==='bloom'){for(let i=0;i<5;i++){const a=Math.PI+i*Math.PI/4;el(Math.cos(a)*9,-38+Math.sin(a)*7+b,2.8,2.8,['#e85a6a','#f0c040','#ffffff','#e85a6a','#a070e0'][i],'#7a3a3a')}el(0,-45+b,1.4,1.4,'#f0e080')}}
function drawMob(m){const d=m.d,c=d.col,k=shade(c,-.45);cx.save();cx.translate(m.x,m.y);const dp=m.dead?(gt-m.dieT)/.45:0;if(dp){cx.translate(0,-dp*12);cx.scale(1+dp*.4,1-dp*.3)}
 if(d.boss){cx.globalAlpha=.25+.1*Math.sin(gt*4);el(0,0,m.r*1.6,m.r*.6,'#ff4a2a');cx.globalAlpha=1}
 if(m.hf>gt)cx.globalAlpha=.55;if(dp)cx.globalAlpha=Math.max(0,1-dp);
 cx.scale(d.sz,d.sz);if(d.sh!=='humn'&&d.sh!=='imp')shadow(12);cx.scale(m.fx||1,1);
 const t=gt*4+m.ph,b=Math.sin(t)*2;
 switch(d.sh){
 case'blob':{const q=Math.sin(t)*1.5;el(0,-10,13+q,10-q,c,k);el(-4,-15,4,2.5,'rgba(255,255,255,.16)');eyes(2,-11,4);break}
 case'ears':el(-3,-22,2.8,8,c,k);el(3,-23,2.8,8,c,k);el(-3,-22,1.2,5,'#5a1a1a');el(3,-23,1.2,5,'#5a1a1a');el(0,-10+b*.5,11,9,c,k);eyes(3,-11,3.5);el(3,-6,1.8,1.3,'#d88');break;
 case'plant':cx.strokeStyle='#3a7a2a';cx.lineWidth=3;cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(b,-10,0,-16);cx.stroke();el(-7,-5,7,3,'#4a9a3a','#2a5a2a');el(7,-7,7,3,'#4a9a3a','#2a5a2a');
  for(let i=0;i<5;i++){const a=i*1.256+gt*.5;el(Math.cos(a)*7,-22+b*.4+Math.sin(a)*6,4,4,shade(c,.2),k)}el(0,-22+b*.4,7,6.5,c,k);eyes(1,-22+b*.4,3);break;
 case'fly':{const w=Math.abs(Math.sin(gt*30))*7+2;cx.globalAlpha*=.75;el(-6,-30+b*2,7,w*.6,'#e8f4ff','#9ab');el(6,-30+b*2,7,w*.6,'#e8f4ff','#9ab');cx.globalAlpha=m.hf>gt?.55:1;el(0,-22+b*2,10,8,c,k);if(d.id==='buzz'){cx.fillStyle='#2a2a2a';cx.fillRect(-4,-29+b*2,2.5,14);cx.fillRect(1,-29+b*2,2.5,14)}eyes(3,-23+b*2,3.5,'#a01818');break}
 case'beast':case'drake':{cx.fillStyle=k;[-10,-4,4,10].forEach((x,i)=>cx.fillRect(x,-7+(i%2?b*.6:-b*.6),3.5,7));
  if(d.sh==='drake'){poly([[-2,-18],[-16,-38+b*2],[-8,-22],[6,-22]],shade(c,.2),k)}
  cx.strokeStyle=c;cx.lineWidth=3;cx.beginPath();cx.moveTo(-14,-13);cx.quadraticCurveTo(-20,-14,-21,-20+b);cx.stroke();
  el(0,-13,15,9,c,k);el(13,-17,7.5,7,c,k);poly([[10,-23],[12,-29],[15,-23]],k);
  if(d.tusk)poly([[17,-14],[22,-17],[18,-12]],'#f4efe0');if(d.sh==='drake')poly([[12,-23],[10,-31],[15,-24]],'#2a1a10');
  el(15,-18,2,2.2,'#fff');el(15.6,-18,1.1,1.5,'#c01818');break}
 case'mush':rr(-5,-14,10,14,3,'#efe3cc','#a99');cx.beginPath();cx.ellipse(0,-15+b*.3,14,10,0,Math.PI,0);cx.closePath();cx.fillStyle=c;cx.fill();cx.strokeStyle=k;cx.lineWidth=1.5;cx.stroke();el(-5,-20,2.5,2,'#fff');el(5,-21,2,1.6,'#fff');eyes(1,-9,3);break;
 case'crawl':for(let i=3;i>=0;i--)el(-6-i*5,-8-i*4-(i?b*.4:0),5-i*.6,4-i*.4,c,k);el(-22,-24+b,3,3,'#3a1a0a');el(4,-8,9,6,c,k);el(14,-12,4,3,c,k);el(14,-4,4,3,c,k);eyes(6,-10,2.5);break;
 case'worm':for(let i=4;i>=0;i--)el(-i*7,-8-Math.sin(t+i)*3,7-i*.5,7-i*.5,i%2?shade(c,-.15):c,k);eyes(2,-10,3);break;
 case'humn':drawHuman(0,0,{c,h:d.undead&&d.id==='mummy'?c:shade(c,-.3),mv:!!m.agg,skin:d.skin,ey:'#ff3030',wt:d.wt,cape:d.boss?shade(c,-.3):null});break;
 case'imp':drawHuman(0,0,{c,s:.85,mv:1,skin:shade(c,.3),h:'#2a0a0a',ey:'#ffe040',horn:'#2a1a1a'});break;
 case'golem':rr(-12,-14,24,14,3,c,k);rr(-9,-30+b*.3,18,16,3,shade(c,.12),k);rr(-17,-27,6,15,2,c,k);rr(11,-27,6,15,2,c,k);el(-3,-23+b*.3,2,2,d.id==='mgolem'?'#ffd040':'#7ff');el(4,-23+b*.3,2,2,d.id==='mgolem'?'#ffd040':'#7ff');break;
 case'ghost':{cx.globalAlpha*=.85;cx.fillStyle=c;cx.beginPath();cx.moveTo(-11,-6+b);for(let i=0;i<=4;i++)cx.lineTo(-11+i*5.5,(i%2?-2:-7)+b);cx.lineTo(11,-24+b);cx.quadraticCurveTo(0,-44+b,-11,-24+b);cx.closePath();cx.fill();cx.strokeStyle=k;cx.lineWidth=1.5;cx.stroke();cx.globalAlpha=1;el(-3,-25+b,2.2,3,'#ffef8a');el(4,-25+b,2.2,3,'#ffef8a');break}}
 cx.restore()}
function drawDeco(o){cx.save();cx.translate(o.x,o.y);cx.scale(o.s,o.s);
 switch(o.k){
 case'tree':{el(0,0,16,6,'rgba(0,0,0,.2)');cx.fillStyle='#6a4a2a';cx.fillRect(-4,-22,8,22);const g=o.c&&o.c[0]==='#'&&o.c.length===7?o.c:'#3f8a3a';el(0,-38,20,16,shade(g,-.15),shade(g,-.5));el(-9,-30,13,10,g);el(8,-44,12,10,shade(g,.15));break}
 case'bush':el(-6,-8,10,8,'#3f8a3a','#24502a');el(6,-9,10,8,'#4a9a44','#24502a');break;
 case'flower':el(0,0,3,3,o.c&&o.c.length===7&&!o.c.startsWith('#4')&&!o.c.startsWith('#2')?o.c:'#8a3a4a');el(0,0,1.2,1.2,'#c8b878');el(7,4,2,2,'#a8a090');break;
 case'tuft':cx.strokeStyle='rgba(30,60,20,.4)';cx.lineWidth=2;cx.beginPath();cx.moveTo(-4,0);cx.lineTo(-6,-7);cx.moveTo(0,0);cx.lineTo(0,-9);cx.moveTo(4,0);cx.lineTo(6,-7);cx.stroke();break;
 case'rock':el(0,-5,12,8,'#8a8a90','#4a4a50');el(-3,-8,5,3,'#a8a8ae');break;
 case'cactus':rr(-5,-34,10,34,5,'#3f9a5a','#1f5a2a');rr(-14,-24,6,14,3,'#3f9a5a','#1f5a2a');rr(8,-28,6,12,3,'#3f9a5a','#1f5a2a');break;
 case'bone':cx.strokeStyle='#efe9d8';cx.lineWidth=3;cx.beginPath();cx.moveTo(-6,0);cx.lineTo(6,-3);cx.stroke();el(-6,0,2.5,2.5,'#efe9d8');el(6,-3,2.5,2.5,'#efe9d8');break;
 case'crystal':cx.globalAlpha=.2+.12*Math.sin(gt*2+o.x);el(0,-14,18,22,'#8fd8ff');cx.globalAlpha=1;poly([[0,-36],[7,-14],[0,0],[-7,-14]],'#9fd8ff','#3a6a9a');poly([[10,-20],[14,-8],[9,0],[5,-8]],'#c8eaff','#3a6a9a');break;
 case'stal':poly([[-8,0],[0,-28],[8,0]],'#5a5f78','#2a2f48');break;
 case'pillar':rr(-8,-44,16,44,2,'#a8a4a0','#5a5654');cx.fillStyle='#8a8682';cx.fillRect(-11,-4,22,4);break;
 case'grave':rr(-8,-20,16,20,6,'#8a8890','#4a4850');cx.fillStyle='#5a5860';cx.fillRect(-1,-16,2,9);cx.fillRect(-4,-13,8,2);break;
 case'lava':{const p=.5+.5*Math.sin(gt*2+o.x);el(0,0,26,12,'#3a1a10');el(0,0,22,9,`rgb(255,${100+p*60|0},30)`);el(-4,-2,8,3,'#ffd060');break}
 case'vent':el(0,-4,12,7,'#2a1a18','#140a08');cx.globalAlpha=.3;el(0,-10-(gt*20+o.x)%24,6,6,'#999');cx.globalAlpha=1;break;
 case'house':{const w=o.w,h=70;cx.fillStyle='rgba(0,0,0,.18)';cx.fillRect(-w/2+6,-4,w,10);rr(-w/2,-h,w,h,2,'#7e7462','#3a3428');poly([[-w/2-10,-h],[0,-h-48],[w/2+10,-h]],o.c,shade(o.c,-.4));cx.fillStyle='#6a4a2a';cx.fillRect(-12,-34,24,34);cx.fillStyle='#d89a48';cx.fillRect(-w/2+12,-54,20,16);cx.fillRect(w/2-32,-54,20,16);break}
 case'fountain':el(0,0,62,26,'#9a9a9a','#5a5a5a');el(0,-2,54,21,'#2a4a62');cx.globalAlpha=.6;el(0,-2,30+Math.sin(gt*3)*4,12,'#bfe8ff');cx.globalAlpha=1;rr(-6,-40,12,38,3,'#b8b8b8','#6a6a6a');el(0,-42,14,6,'#b8b8b8','#6a6a6a');cx.globalAlpha=.7;el(0,-52-Math.abs(Math.sin(gt*3))*4,5,8,'#d8f2ff');cx.globalAlpha=1;break;
 case'torch':{cx.fillStyle='#2a2420';cx.fillRect(-2,-34,4,34);const f=1+Math.sin(gt*13+o.x)*.15;cx.globalAlpha=.18;el(0,-40,26*f,22*f,'#ff9a3a');cx.globalAlpha=1;el(0,-39,4*f,7*f,'#ff7a2a');el(0,-38,2,4,'#ffe080');break}
 case'lamp':cx.fillStyle='#3a3a40';cx.fillRect(-2,-40,4,40);el(0,-44,6,6,'#ffe6a0');cx.globalAlpha=.2;el(0,-44,16,16,'#ffe6a0');cx.globalAlpha=1;break;}
 cx.restore()}
function drawPortal(p){const a=gt*2;cx.save();cx.translate(p.x,p.y);for(let i=0;i<3;i++){cx.globalAlpha=.5-i*.12;cx.strokeStyle=['#6fd0ff','#a8e8ff','#ffffff'][i];cx.lineWidth=3;cx.beginPath();cx.ellipse(0,0,22-i*6,9-i*2.5,0,a+i,a+i+4.5);cx.stroke()}cx.globalAlpha=.25;el(0,0,24,10,'#6fd0ff');cx.globalAlpha=1;cx.restore();label(p.x+(p.x<100?40:p.x>900?-40:0),p.y-22,(p.x<100?'◀ ':'')+MAPS[p.to].n+(p.x>900?' ▶':''),'#bfeaff')}
function draw(){if(!P||!S)return;const M=MAPS[P.map],sz=M.sz;
 const cam=(p,v,ex)=>{const lo=-40,hi=sz-v+40+ex;return lo>hi?(sz-v+ex)/2:cl(p,lo,hi)};
 const Z=RT.z=(W<600?Math.max(1,Math.round(PX*1.1*DPR))/(PX*DPR):1)*(P.zm||1),VW=W/Z,VH=H/Z;RT.cx=cam(P.x-VW/2,VW,0);RT.cy=cam(P.y-VH*.46,VH,90/Z);RT.cx=Math.round(RT.cx*Z)/Z;RT.cy=Math.round(RT.cy*Z)/Z;
 cx.fillStyle=M.town?'#15181a':shade(M.g,-.6);cx.fillRect(0,0,W,H);
 cx.save();cx.scale(Z,Z);cx.translate(-RT.cx+(Math.random()-.5)*RT.shk*2,-RT.cy+(Math.random()-.5)*RT.shk*2);
 cx.imageSmoothingEnabled=false;const G=RT.gnd;if(G){const sx=cl(Math.floor(RT.cx/PX)-1,0,G.N),sy=cl(Math.floor(RT.cy/PX)-1,0,G.N),sw=Math.min(G.N-sx,Math.ceil(VW/PX)+3),sh=Math.min(G.N-sy,Math.ceil(VH/PX)+3);if(sw>0&&sh>0)cx.drawImage(G.c,sx,sy,sw,sh,sx*PX,sy*PX,sw*PX,sh*PX)}
 if(G)for(const[x,y,t,ph]of G.sp){const a=Math.sin(gt*(t===3?1.5:2.2)+ph);if(t===2){if(a>.8){cx.fillStyle='#cfeee8';cx.fillRect(x*PX,y*PX,PX*2,PX)}}else{cx.globalAlpha=.25+.25*a;cx.fillStyle='#ffd070';cx.fillRect(x*PX-PX,y*PX-PX,PX*3,PX*3);cx.globalAlpha=1}}
 cx.strokeStyle='rgba(0,0,0,.35)';cx.lineWidth=6;cx.strokeRect(0,0,sz,sz);
 for(const o of RT.deco)if(o.k==='lava'||o.k==='vent')drawDeco(o);
 for(const p of M.portals)if(!p.hid||night()>.5)drawPortal(p);for(const l of RT.loot)drawLoot(l);
 if(RT.click&&gt-RT.click.t<.5){cx.globalAlpha=1-(gt-RT.click.t)*2;el(RT.click.x,RT.click.y,10+(gt-RT.click.t)*20,5+(gt-RT.click.t)*10,null,'#fff');cx.globalAlpha=1}
 if(RT.tg&&!RT.tg.dead){cx.save();cx.translate(RT.tg.x,RT.tg.y);cx.rotate(gt*2);cx.setLineDash([6,5]);el(0,0,RT.tg.r+8,(RT.tg.r+8)*.45,null,'#ff4a4a');cx.restore()}
 const L=[];for(const o of RT.deco)if(!FLAT[o.k]&&o.x>RT.cx-160&&o.x<RT.cx+VW+160&&o.y>RT.cy-40&&o.y<RT.cy+VH+260)L.push([o.y,0,o]);const vis=o=>o.x>RT.cx-120&&o.x<RT.cx+VW+120&&o.y>RT.cy-60&&o.y<RT.cy+VH+200;for(const m of RT.mobs)if((!m.dead||gt-(m.dieT||-9)<.45)&&vis(m))L.push([m.y,1,m]);for(const b of RT.bots)if(vis(b))L.push([b.y,4,b]);if(RT.pet&&pet()&&!P.dead)L.push([RT.pet.y,5,RT.pet]);if(M.town)for(const n of NPC)L.push([n.y,2,n]);for(const n of RT.nodes||[])if(!n.rt&&vis(n))L.push([n.y,0,n]);L.push([P.y,3,P]);
 L.sort((a,b)=>a[0]-b[0]);
 for(const[,k,o]of L){if(k){const z=k===1?o.d.sz:1;cx.globalAlpha=.28;el(o.x,o.y,10*z,3.6*z,'#000');cx.globalAlpha=1}if(k===0)drawObj(o);else if(k===1){if(o.pkk&&window.__nxpk&&window.__nxpk(o)){}else if(MIMG[o.d.spr]&&MIMG[o.d.spr].complete&&MIMG[o.d.spr].naturalWidth)drawMonSpr(o);else pixC(o,o.x,o.y,Math.min(3,o.d.sz),(o.fx||1)+'|'+(o.hf>gt)+'|'+(o.dead?1:0)+'|'+(o.agg?1:0),()=>drawMob({...o,x:0,y:0,_pc:null}))}else if(k===2){if(!drawHero(o,JOBSPR[NJ[o.a]]||'h_drift',{fx:o.x>500?-1:1}))pixC(o,o.x,o.y,.75,'',()=>drawHuman(0,0,{c:o.c,h:o.h,dir:o.x>500?-1:1,job:NJ[o.a]}),.5)}else if(k===4&&!(o.down>gt)&&drawHero(o,o.look!==undefined?(o.look||JOBSPR[o.j]):(o.look=((o.tier==='god'||o.tier==='vet')&&Math.random()<.55)?LOOKS[RI(0,LOOKS.length-1)]:null)||JOBSPR[o.j],{ga:null,mv:o.mv,fx:o.fx||1,atkT:o.sw,aura:o.tier==='god'?'#ffd36a':o.tier==='vet'?'#9ad8ff':null,dye:o.dye!==undefined?o.dye:(o.dye=Math.random()<.45?Object.keys(DYES)[RI(0,10)]:null),fam:o.tier==='god'?(o.fam!==undefined?o.fam:(o.fam=Math.random()<.5?['xfuzzfly','xfalseseraph','xicicleimp','xjelly','xsnowveilsprite'][RI(0,4)]:null)):null})){}
  else if(k===4)pixC(o,o.x,o.y,.85,(o.fx||1)+'|'+(o.mv?1:0)+'|'+(o.down>gt?1:0)+'|'+(gt-(o.sw||-9)<.12?1:0),()=>{if(o.down>gt){cx.save();cx.rotate(-1.4);drawHuman(0,0,{c:'#5a5a5a',h:o.h,ns:1});cx.restore()}else drawHuman(0,0,{c:o.skin?o.skin.body:JOBS[o.j].c,h:o.h,mv:o.mv,dir:o.fx||1,wt:o.mode==='idle'?null:((IT[(o.g||(o.g=botGear(o.j,o.lv||1))).w]||{}).wt||JOBS[o.j].w[0]),sw:gt-(o.sw||-9)<.12,cape:o.skin?o.skin.cape:null,job:o.j,body:o.skin?o.skin.body:null,gear:o.g||(o.g=botGear(o.j,o.lv||1)),hat:o.skin&&o.skin.hat,aura:o.skin&&o.skin.aura,sit:o.mode==='idle'||o.mode==='vend'})},.5)
  else if(k===5)drawPet(o)
  else if(P.dead)pix(P.x,P.y,1,()=>{cx.rotate(-1.4);drawHuman(0,0,{c:'#8a8a8a',h:P.hair,ns:1})})
  else{{const w=wearOf();drawMount();if(!drawHero(RT,pSpr(),RT._pa={ga:lookGA(),x:P.x,y:P.y-mntY(),mv:RT.moving,fx:RT.face,atkT:RT.swing,hurtT:RT.hitT,hurtD:-(RT.face||1),hat:w.hat,aura:w.aura,gear:P.wear&&P.wear.showGear?(RT.gl||(RT.gl=gearLook())):null,dye:P.wear.dye?SKINS.find(x=>x.id===P.wear.dye)?.dye:null,fam:famOf()}))pixC(RT,P.x,P.y,.85,RT.face+'|'+(RT.moving?1:0)+'|'+(gt-RT.swing<.12?1:0)+'|'+P.job+S.wt+P.hair+P.eye+JSON.stringify(P.wear)+JSON.stringify(gearOfP()),()=>drawHuman(0,0,pOpts(w)),.5)}if(RT.shield>0){cx.globalAlpha=.22;el(P.x,P.y-20,22,28,'#bfe8ff');cx.globalAlpha=1}drawSt(P.x,P.y,RT.pst,1)}}
 try{drawZones()}catch(e){}
 for(const f of RT.fx){const p=f.t/f.d;if(f.ar){const x=f.x+(f.x2-f.x)*p,y=f.y+(f.y2-f.y)*p,a=Math.atan2(f.y2-f.y,f.x2-f.x);cx.strokeStyle='#f5e6c0';cx.lineWidth=2;cx.beginPath();cx.moveTo(x-Math.cos(a)*12,y-Math.sin(a)*12);cx.lineTo(x,y);cx.stroke();continue}
  if(f.pil){cx.globalAlpha=(1-p)*.45;cx.fillStyle=f.c;cx.fillRect(f.x-f.r/2,f.y-160,f.r,160);cx.globalAlpha=1;continue}const r=f.r*(.3+.7*p);cx.globalAlpha=(1-p)*.3;el(f.x,f.y,r,r*.5,f.c);cx.globalAlpha=1-p;cx.strokeStyle=f.c;cx.lineWidth=4*(1-p)+1;cx.beginPath();cx.ellipse(f.x,f.y,r,r*.5,0,0,7);cx.stroke();cx.globalAlpha=1}
 drawVF();
 for(const q of RT.pt){cx.globalAlpha=Math.min(1,q.l/q.m*1.6);cx.fillStyle=q.c;cx.fillRect(Math.round(q.x/PX)*PX,Math.round(q.y/PX)*PX,q.s,q.s)}cx.globalAlpha=1;
 for(const m of RT.mobs){if(m.dead)continue;if(m.st)drawSt(m.x,m.y,m.st,m.d.sz);const w=m.d.boss?60:m.d.mini?48:34;if(m.hp<m.mhp||m===RT.tg||m.d.boss||m.d.mini)bar(m.x-w/2,m.y+7,w,4,m.hp/m.mhp,'#e8453c');if(m.pkk){const q=pkLbl(m);label(m.x,m.y+22,q[0],q[1],'600 11px Kanit,sans-serif')}else if(m===RT.tg||m.d.boss||m.d.mini||m.elite||m.tr)label(m.x,m.y-30*m.d.sz-8,(m.tr?'ตัวขนสมบัติ ':m.elite?'ทองคำ ':'')+m.d.n+' Lv'+m.lv+' · '+ELN[m.d.el||'neu'],m.d.boss?'#ffb02a':m.d.mini?'#d8a8ff':'#ffffff')}
 if(M.town){for(const n of NPC)label(n.x,n.y-50,n.n,'#ffe08a');const n=NPC.find(n=>n.a==='story'),rd=sReady();el(n.x,n.y-74,9,9,rd?'#ffd36a':'#ffffff','#5a4a1a');ptxt(n.x,n.y-69,rd?'!':'…','#3a2a00','600 13px Kanit,sans-serif')}
 for(const b of RT.bots){if(b.pm){label(b.x,b.y+16,'['+PROLE[b.pm.role].n+'] '+b.n+(ptBond(b.n)?' ♥'+ptBond(b.n):''),PROLE[b.pm.role].c,'600 11px Kanit,sans-serif');if(!(b.down>gt))bar(b.x-16,b.y+24,32,3,b.hp/b.mhp,'#5ad06a');continue}label(b.x,b.y+16,(b.tier==='god'?'★ ':'')+b.n+' Lv'+b.lv,b.tier==='god'?'#ffd36a':b.tier==='newbie'?'#a8d0a8':'#d8d4cc','11px Kanit,sans-serif');if(b.mode==='vend'){cx.font='600 11px Kanit,sans-serif';const w=cx.measureText(b.sign).width+12;rr(b.x-w/2,b.y-74,w,18,4,'#fffbe8','#8a6a2a');ptxt(b.x,b.y-61,b.sign,'#5a3a10','600 11px Kanit,sans-serif')}else if(b.emo&&b.emE>gt){el(b.x+14,b.y-58,9,8,'#fff','#555');ptxt(b.x+14,b.y-54,b.emo,'#333','600 10px Kanit,sans-serif')}}
 for(const l of RT.loot){const t=IT[l.id].t;if(t==='card'||t==='eq')label(l.x,l.y+14,IT[l.id].n,t==='card'?'#ff9af0':'#ffd36a','11px Kanit,sans-serif')}
 if(RT.pet&&pet()&&!P.dead){const q=pet();label(RT.pet.x,RT.pet.y+13,MB[q.id].n+' Lv'+q.lv,'#bfe8ff','10px Kanit,sans-serif')}
 label(P.x,P.y+18,P.name||'',P.dead?'#aaa':pkPCol(),'600 11px Kanit,sans-serif');if(P.title){const t=TITLES.find(t=>t.id===P.title);if(t)label(P.x,P.y+31,'«'+t.n+'»','#d9b46a','10px Kanit,sans-serif')}
 for(const t of RT.tx){cx.globalAlpha=1-t.t*t.t;{const sc=1+Math.max(0,.15-t.t)*3;label(t.x,t.y-t.t*34,t.s,t.c,`600 ${Math.round((t.b?20:14)*sc)}px Kanit,sans-serif`)}}cx.globalAlpha=1;
 cx.restore();drawAmb();drawFun();renderUlt()}
let last=performance.now();
function loop(now){if(P&&P.eco&&now-last<29){requestAnimationFrame(loop);return}const dt=Math.min(P&&P.eco?.08:.05,(now-last)/1000);last=now;try{if(RT.hs>0&&!RT.manual){RT.hs-=dt}else if(!RT.manual)update(dt);draw()}catch(e){console.error(e)}requestAnimationFrame(loop)}

