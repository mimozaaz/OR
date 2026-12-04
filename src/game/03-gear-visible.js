// ===== visible gear: boss heads, gear auras, refine auras, legendary weapon glow =====
const GEARFX={kingc:['#a05ad0','head','หัวราชันเมือกบนหัว'],antl:['#e8dcc0','head','หัวเทพไพรบนหัว'],tricorn:['#4a8ab8','head','หัวกัปตันบนหัว'],dragarm:['#ff6a1a','fire','ไฟนรกลุกรอบตัว'],pharw:['#d8b050','sand','ทรายดำวนรอบตัว'],frostfang:['#9ae0ff','frost','ไอเย็นรอบตัว'],oriwing:['#fff2b0','wing','ปีกแสงที่หลัง'],crring:['#b8e0ff','spark','ประกายผลึก'],riftcrown:['#c08aff','spark','ประกายรอยแยก']};
const GELC={fire:'#ff7a3a',water:'#5ac8ff',wind:'#9af0a0',earth:'#c8a06a',holy:'#fff2a0',shadow:'#b07aff',ghost:'#c8c8ff',poison:'#9ae05a'};
function bossOf(id){const k=Object.keys(MB).find(k=>MB[k].boss&&(MB[k].drops||[]).some(x=>x[0]===id));return k||null}
function gearLook(){const o={fx:[],bhead:null,ref:0,wc:null};for(const s in P.eq){const e=P.eq[s];if(!e)continue;const d=IT[e.id],g=GEARFX[e.id];if(g){if(g[1]==='head'){const b=bossOf(e.id);if(b)o.bhead=b}else o.fx.push(g)}if(s==='w'||s==='a')o.ref=Math.max(o.ref,e.r||0);if(s==='w'&&(d.x||(e.r||0)>=7))o.wc=GELC[d.el]||(d.x?'#ffd36a':'#bfe0ff')}return o}
function drawGearBack(x,y,g){const a0=cx.globalAlpha;
 if(g.ref>=7){const q=.5+.5*Math.sin(gt*3),c=g.ref>=10?'#ffd36a':g.ref>=9?'#c08aff':'#7ac8ff';cx.globalAlpha=a0*(.22+.15*q);el(x,y,26+g.ref,9,c);cx.globalAlpha=a0*.12;el(x,y,34+g.ref,12,c);
  if(g.ref>=10){const gr=cx.createLinearGradient(0,y-120,0,y);gr.addColorStop(0,'rgba(255,211,106,0)');gr.addColorStop(1,'rgba(255,211,106,.35)');cx.globalAlpha=a0*(.5+.3*q);cx.fillStyle=gr;cx.fillRect(x-18,y-120,36,120)}cx.globalAlpha=a0}
 for(const f of g.fx)if(f[1]==='wing'){const mo=RT._mo,spd=mo?Math.min(1,Math.hypot(mo.vx,mo.vy)/120):0,fl=Math.sin(gt*(4+spd*5))*(.18+spd*.08)+spd*.3;cx.save();cx.translate(x,y-40);for(const sd of[-1,1]){cx.save();cx.scale(sd,1);cx.rotate(-.35+fl);const gr=cx.createLinearGradient(0,0,46,-30);gr.addColorStop(0,'rgba(255,242,176,.85)');gr.addColorStop(1,'rgba(255,242,176,0)');cx.fillStyle=gr;cx.beginPath();cx.moveTo(2,0);cx.quadraticCurveTo(30,-44,58,-30);cx.quadraticCurveTo(40,-18,50,-8);cx.quadraticCurveTo(30,-6,40,6);cx.quadraticCurveTo(18,4,2,6);cx.closePath();cx.globalAlpha=a0*.75;cx.fill();cx.restore()}cx.restore();cx.globalAlpha=a0}}
function gearEmit(x,y,g,atk){if(RT.pt.length>260||(P&&P.eco&&Math.random()<.5))return;const P2=(c,vx,vy,l,gv,sz)=>RT.pt.push({x,y,c,l,m:l,s:PX*(sz||1),vx,vy,g:gv||0});
 for(const f of g.fx){const c=f[0];if(Math.random()>.35)continue;const ox=R(-14,14),oy=R(-50,-5);
  if(f[1]==='fire'){const p=RT.pt[RT.pt.push({x:x+ox,y:y+oy*.4,c:Math.random()<.5?c:'#ffd36a',l:.6,m:.6,s:PX,vx:R(-10,10),vy:-R(40,90),g:0})-1]}
  else if(f[1]==='sand'){const a=gt*3+Math.random()*6;RT.pt.push({x:x+Math.cos(a)*22,y:y-10+Math.sin(a)*6,c,l:.5,m:.5,s:PX,vx:-Math.sin(a)*40,vy:R(-10,5),g:0})}
  else if(f[1]==='frost'){RT.pt.push({x:x+ox,y:y-R(0,10),c,l:.9,m:.9,s:PX,vx:R(-12,12),vy:-R(5,20),g:0})}
  else if(f[1]==='spark'){RT.pt.push({x:x+ox,y:y+oy,c:Math.random()<.5?c:'#fff',l:.4,m:.4,s:PX,vx:0,vy:-12,g:0})}
  else if(f[1]==='wing'&&Math.random()<.3){RT.pt.push({x:x+R(-40,40),y:y-R(40,70),c,l:1,m:1,s:PX,vx:R(-8,8),vy:R(10,25),g:0})}}
 if(g.ref>=9&&Math.random()<.25)RT.pt.push({x:x+R(-16,16),y:y-R(0,8),c:g.ref>=10?'#ffd36a':'#c08aff',l:.9,m:.9,s:PX,vx:0,vy:-R(30,60),g:0});
 if(g.wc&&atk)for(let i=0;i<4;i++)RT.pt.push({x:x+(RT.face||1)*R(14,34),y:y-R(18,40),c:g.wc,l:.35,m:.35,s:PX,vx:(RT.face||1)*R(40,110),vy:R(-30,30),g:0})}
function drawBossHead(m,Q,im,f,k){const b=MB[m.bhead],spr=b.spr||m.bhead,Q2=MSPR[spr],im2=MIMG[spr];if(!Q2||!im2||!im2.complete||!im2.naturalWidth){loadMon(spr);return}
 const f2=(Q2.an.idle||Q2.an.walk)[0],h=headAt(m.d.spr,im,f,Q),bb=BHB[spr]||(BHB[spr]=bheadBox(im2,f2));if(!bb)return;const sc=h[2]*2.3/bb.w;cx.save();cx.translate(h[0]*k,(h[1]+h[2]*.85)*k);if(m._mo)cx.rotate(m._mo.ht*.6*Math.sign(m._mo.fl||1));cx.scale(sc*k,sc*k);cx.imageSmoothingEnabled=false;cx.drawImage(im2,f2[0]+bb.x,f2[1]+bb.y,bb.w,bb.h,-bb.w/2,-bb.h,bb.w,bb.h);cx.restore()}
const BHB={};
function bheadBox(im,f){try{const c=mkC(f[2],f[3]),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,f[0],f[1],f[2],f[3],0,0,f[2],f[3]);const d=g.getImageData(0,0,f[2],f[3]).data;let t=-1,b=-1;for(let y=0;y<f[3]&&t<0;y++)for(let x=0;x<f[2];x++)if(d[(y*f[2]+x)*4+3]>100){t=y;break}for(let y=f[3]-1;y>=0&&b<0;y--)for(let x=0;x<f[2];x++)if(d[(y*f[2]+x)*4+3]>100){b=y;break}if(t<0)return null;const hh=Math.round((b-t)*.45),y1=t+hh;let l=f[2],r=0;for(let y=t;y<y1;y++)for(let x=0;x<f[2];x++)if(d[(y*f[2]+x)*4+3]>100){if(x<l)l=x;if(x>r)r=x}return{x:l,y:t,w:Math.max(4,r-l+1),h:hh}}catch(e){return{x:0,y:0,w:f[2],h:Math.round(f[3]*.42)}}}
function refB(d,r){const o={atk:0,matk:0,def:0,hp:0,mdef:0,crit:0};if(!r)return o;const w=d.s==='w',k=i=>i>7?1.5:1;
 for(let i=1;i<=r;i++){if(w){o.atk+=Math.round(refAtk(d)*k(i));if(d.matk)o.matk+=Math.round((2+d.matk*.06)*k(i))}else{o.def+=Math.round((d.s==='a'?2:1)*k(i));if(d.s==='a')o.hp+=2;if(d.s==='sh'||d.s==='g')o.hp+=1;if(d.s==='h')o.mdef+=1}}
 if(w&&r>=7)o.crit+=3;if(w&&r>=10)o.crit+=5;return o}
function refTxt(d,r){const o=refB(d,r),a=[];if(o.atk)a.push('ATK +'+o.atk);if(o.matk)a.push('MATK +'+o.matk);if(o.def)a.push('DEF +'+o.def);if(o.hp)a.push('HP +'+o.hp+'%');if(o.mdef)a.push('MDEF +'+o.mdef);if(o.crit)a.push('คริ +'+o.crit);return a.join(' · ')}
function refDiff(d,r){const a=refB(d,r),b=refB(d,r+1),base={atk:d.s==='w'?d.atk:0,matk:d.matk||0,def:d.s==='w'?0:d.def||0},o=[];for(const[k,l]of[['atk','ATK'],['matk','MATK'],['def','DEF'],['hp','HP%'],['mdef','MDEF'],['crit','คริ']])if(b[k]>a[k]){const z=base[k]||0;o.push(l+' '+(z+a[k])+' → '+(z+b[k])+' (+'+(b[k]-a[k])+')')}return o.join(' · ')}
function calc_core(){RT.gl=null;
 const b={};const add=o=>{for(const k in o)b[k]=(b[k]||0)+o[k]};
 let watk=0,wmatk=0,wt=null,edef=0;
 for(const s in P.eq){const e=P.eq[s];if(!e)continue;const d=IT[e.id];if(!d)continue;
  const rb=refB(d,e.r);if(s==='w'){watk=(d.atk||0)+rb.atk;wmatk=(d.matk||0)+rb.matk;wt=d.wt}else edef+=(d.def||0)+rb.def;add({hpPct:rb.hp,mdef:rb.mdef,crit:rb.crit});
  if(d.b)add(d.b);if(e.bx)add(e.bx);(e.c||[]).forEach(c=>IT[c]&&add(IT[c].b))}
 for(const k in P.sk){const s=SK[k];if(s&&s.t==='pas'&&P.sk[k]>0&&inLine(s.j))add(s.b(P.sk[k]))}
 for(const j of line(P.job))if(PASV[j])add(PASV[j][1]);{const q=P.pets&&P.pet!=null?P.pets[P.pet]:null;if(q){const hs=k=>q.sk===k||q.sk2===k;if(hs('ward'))add({red:8});if(hs('hunt'))add({expb:8})}}
 for(const k in RT.bf)add(SK[k].bf(RT.bf[k].l));if(P.title){const t=TITLES.find(t=>t.id===P.title);if(t)add(t.b)}if(RT.food&&RT.food.t>gt)add(RT.food.b);if(RT.wx&&WX[RT.wx.k].b)add(WX[RT.wx.k].b);if(P.house)add(furnB());if(restOn())add({expb:P.rest.x});add(csB());{const q=pet();if(q&&q.ev)add({str:3,agi:3,vit:3,int:3,dex:3,luk:3})}if(P.mnt&&MOUNTS[P.mnt])add({spd:MOUNTS[P.mnt].s});
 const g=k=>b[k]||0,st={};for(const k of STATS)st[k]=P.st[k]+g(k);
 const J=JOBS[P.job],ranged=wt==='bow',main=ranged?st.dex:st.str,sec=ranged?st.str:st.dex;
 S={...st,wt,ranged,
  atk:Math.floor((watk*(1+main/200)+main+(main/10|0)**2+sec/5+st.luk/5+g('atk'))*(1+g('atkPct')/100)),
  matk:Math.floor((st.int+(st.int/7|0)**2+wmatk+g('matk'))*(1+g('matkPct')/100)),
  def:edef+g('def'),sdef:Math.floor(st.vit/2),mdef:Math.floor(st.int/2+g('mdef')),
  hit:PL()+st.dex+g('hit'),flee:PL()+st.agi+g('flee'),crit:1+st.luk*.3+g('crit'),
  maxhp:Math.floor((35+PL()*J.hp+PL()*PL()*J.hp/40)*(1+st.vit/100)*(1+g('hpPct')/100)),
  maxsp:Math.floor((10+PL()*J.sp)*(1+st.int/100)*(1+g('spPct')/100)),
  delay:Math.max(200,J.dl*(1-st.agi*.004-st.dex*.001)*(1-g('aspd')/100)),
  spd:150*(1+g('spd')/100),range:ranged?220:55,wel:RT.endow&&RT.endow.t>gt?RT.endow.el:(P.eq.w&&IT[P.eq.w.id].el)||'neu',
  dbl:g('dbl'),disc:g('disc'),over:g('over'),falc:g('falc'),refine:g('refine'),hpr:g('hpr'),spr:g('spr'),boss:g('boss'),red:Math.min(60,g('red')),ls:g('ls'),drop:g('drop'),pois:g('pois'),expb:g('expb')};
 {const bad=[];for(const k in S)if(typeof S[k]==='number'&&!Number.isFinite(S[k])){bad.push(k);S[k]=0}if(bad.length&&!RT._nanS){RT._nanS=1;console.warn('NaN stat',bad)}if(!(S.maxhp>0))S.maxhp=1;if(!(S.maxsp>0))S.maxsp=1}if(!Number.isFinite(P.hp))P.hp=S.maxhp;if(!Number.isFinite(P.sp))P.sp=S.maxsp;P.hp=Math.min(P.hp,S.maxhp);P.sp=Math.min(P.sp,S.maxsp);
}

