// ===== ENDGAME 2: ชุดต้นกำเนิด (ล่าแบบมีเป้า + pity + แลกตรา) · หอคอยไร้จุดจบ v2 (ถึง Lv150, คำสาปชั้น, บอสทุก 10 ชั้น, ตราหอคอย) · ภาค 3 + แมพใจกลางผลึก =====
const ORGN={sword:'ราชันเหล็ก',mage:'ปราชญ์ดารา',archer:'พรานอุษา',acol:'นักบุญผลึก',thief:'เงาไร้นาม',merch:'เจ้าสัวทองคำ'};
const ORGH={sword:0,mage:210,archer:95,acol:45,thief:275,merch:30};
const ORGIL={w:150,a:148,r:146,h:144,g:142,f:142};
const ORGCOST={w:600,a:450,r:450,h:400,g:400,f:400};
const ORGSET=[[2,{hpPct:8,red:3},'HP +8% · ลดดาเมจ 3%'],[4,{atkPct:8,matkPct:8,crit:5},'ATK/MATK +8% · คริ +5'],[6,{atkPct:10,matkPct:10,hpPct:10,boss:10,aspd:5},'ATK/MATK +10% · HP +10% · ตีบอส +10% · ความเร็วตี +5%']];
// ---------- สร้างชุดต้นกำเนิด (แทน placeholder จาก 36b) ----------
(()=>{try{
 const hsh=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h};
 for(const fam of ORG_FAM)for(const id of orgIds(fam)){let sd=hsh(id);const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
  const p=id.split('_'),s=p[2],wt=s==='w'?p[3]:null,il=ORGIL[s];
  const d={t:'eq',s,gen:1,u:1,org:1,gr:5,il,fam,lv:s==='w'?125:120,b:{},sl:1,x:1};if(wt){d.wt=wt;if(TWOH.includes(wt))d.sl++}d._b2=1;
  const f=1.6;if(s==='w'){if(wt==='staff'){d.atk=Math.round((6+il*1.1)*f);d.matk=Math.round((10+il*2.4)*f)}else d.atk=Math.round((8+il*2.1)*(GWK[wt]||1)*f)}else if(GSK[s])d.def=Math.max(1,Math.round((1+il*.16)*GSK[s]*f));
  const W=GFW[fam],keys=Object.keys(W),pick=()=>{let t=keys.reduce((a,k)=>a+W[k],0),r=rnd()*t;for(const k of keys){r-=W[k];if(r<=0)return k}return keys[0]};const ks=new Set();let g=0;while(ks.size<4&&g++<60)ks.add(pick());
  for(const k of ks){const x=1.3*(.92+rnd()*.2);d.b[k]=['str','agi','vit','int','dex','luk'].includes(k)?Math.round((2+il/9)*x):['atk','matk'].includes(k)?Math.round(il*.8*x):['def','mdef'].includes(k)?Math.round(il*.12*x+1):['hit','flee'].includes(k)?Math.round((3+il*.3)*x):['hpr','spr'].includes(k)?Math.round((2+il*.25)*x):['ls'].includes(k)?Math.round(2*x):['red','spd','expb'].includes(k)?Math.round(3.5*x):Math.round(5*x)}
  const fx=UFX[fam][Math.floor(rnd()*4)];d.b[fx]=(d.b[fx]||0)+({dbl:9,pois:7,falc:9,over:12,disc:12}[fx]||12);
  d.n=(s==='w'?GWN[wt]:GSN[s])+ORGN[fam];d.hue=ORGH[fam];d.base=gBase(s,wt,il);d.p=150000;d.id=id;IT[id]=d}
 // คืนของที่อาจหลุดไปค้างใน limbo
 if(P&&P.limbo&&P.limbo.length){const left=[];for(const q of P.limbo){if(q&&q.e&&IT[q.e.id]&&/^(og_|twmark|c_o_)/.test(q.e.id)){if(q.slot==='stall')(P.stall=P.stall||[]).push({e:q.e,t:q.t||1});else if(q.slot&&!P.eq[q.slot])P.eq[q.slot]=q.e;else P.inv.push(q.e)}else left.push(q)}P.limbo=left}
 if(typeof calc==='function')calc();
}catch(e){console.error('origin set',e)}})();
function ogCount(){let n=0;for(const k in P.eq){const e=P.eq[k];if(e&&IT[e.id]&&IT[e.id].org)n++}return n}
{const _cs=csB;csB=function(){const o=Object.assign({},_cs()||{});try{const n=ogCount();for(const[k,b]of ORGSET)if(n>=k)for(const s in b)o[s]=(o[s]||0)+b[s]}catch(e){}return o}}
mw('eqInfo',function(next,d,...a){let r=next(d,...a);try{if(d&&d.org)r+=' · <span style="color:#9ad8ff">ชุดต้นกำเนิด (ใส่อยู่ '+ogCount()+' ชิ้น)</span>'}catch(e){}return r});
// ---------- ล่าแบบมีเป้า ----------
function ogS(){return P.og||(P.og={t:null,p:0,own:[]})}
function ogPool(){const L=orgIds(myFam()),J=JOBS[P.job]||{};return L.filter(id=>{const d=IT[id];return d.s!=='w'||(J.w||[]).includes(d.wt)})}
function ogHave(id){const O=ogS();return O.own.includes(id)||P.inv.some(e=>e.id===id)||Object.values(P.eq).some(e=>e&&e.id===id)}
function ogPts(m){const d=m.d;if(m.twb)return 10;if(d.org)return d.boss?25:d.n2?8:.4;const M=MAPS[P.map];if(!M||!M.nx)return 0;if(d.boss)return 12;if(d.n2||d.mini)return 4;return 0}
function ogGive(x,y,force){const O=ogS(),pool=ogPool(),miss=pool.filter(id=>!ogHave(id));
 if(!miss.length){addItem('twmark',150);msg('ได้ชุดต้นกำเนิดครบแล้ว ชิ้นซ้ำแปลงเป็นตราหอคอย +150','#9ad8ff');return}
 const id=O.t&&miss.includes(O.t)&&(force||Math.random()<.5)?O.t:miss[RI(0,miss.length-1)];
 dropLoot(id,x,y,1);O.own.push(id);if(O.t===id)O.t=null;fx(x,y,110,GRC[5],1.2);RT.shk=Math.max(RT.shk||0,10);ban('◆ ชุดต้นกำเนิด: '+IT[id].n+'!');msg('◆ ดรอป '+IT[id].n+' ('+ogPool().filter(ogHave).length+'/'+ogPool().length+')','#9ad8ff')}
mw('kill',function(next,m,...a){const r=next(m,...a);try{if(m&&m.d&&(!m.sum||m.tw||m.nem)){const pt=ogPts(m);if(pt>0){const O=ogS();O.p=Math.min(100,O.p+pt);
 if(O.p>=100){O.p=0;ogGive(m.x,m.y,1)}else if(Math.random()<pt*.004)ogGive(m.x,m.y,0)}}
 if(m&&m.tw&&RT.tw&&(RT.tw.afx||[]).includes('blast')){fx(m.x,m.y,70,'#ff7a4a',.8);if(Math.hypot(m.x-P.x,m.y-P.y)<75&&!P.dead){P.hp=Math.max(1,P.hp-Math.round(S.maxhp*.1));msg('โดนแรงระเบิด!','#ff9a7a')}}}catch(e){console.error(e)}return r});
function ogTake(id,q){let n=q;for(const e of P.inv){if(e.id===id&&n>0){const t=Math.min(n,e.q||1);e.q=(e.q||1)-t;n-=t}}P.inv=P.inv.filter(e=>!(e.id===id&&(e.q||0)<=0));RT.dirty=1}
function ogBuy(id){const d=IT[id];if(!d||!d.org||ogHave(id))return;const c=ORGCOST[d.s];if(cnt('twmark')<c){msg('ตราหอคอยไม่พอ ('+cnt('twmark')+'/'+c+')','#f99');return}
 ogTake('twmark',c);addItem(id,1);ogS().own.push(id);if(ogS().t===id)ogS().t=null;fx(P.x,P.y,90,GRC[5],1);ban('แลกได้ '+d.n+'!');save()}
function ogHTML(){const O=ogS(),L=ogPool(),hv=L.filter(ogHave).length,n=ogCount();
 let h=`<p class="sub">ชุดต้นกำเนิดของ<b>${CFN[myFam()]||myFam()}</b> · มีแล้ว <b>${hv}/${L.length}</b> · ตราหอคอย <b>${fmt(cnt('twmark'))}</b></p>`;
 h+=`<p class="sub">ดรอปจาก: MVP/มินิบอสทวีปสนธยา · มอนในใจกลางผลึก · บอสหอคอยทุก 10 ชั้น<br>เกจโชค <b>${Math.floor(O.p)}%</b> — เต็มแล้วได้ของแน่นอน (เป้าที่ตั้งไว้ก่อน)</p><div style="height:6px;background:#222;border-radius:3px;margin:4px 0 8px"><div style="height:6px;width:${O.p}%;background:#9ad8ff;border-radius:3px"></div></div>`;
 h+=`<p class="sub">โบนัสชุด (ใส่ ${n} ชิ้น): `+ORGSET.map(([k,,t])=>`<span style="color:${n>=k?'#bfe8a0':'#888'}">${k} ชิ้น: ${t}</span>`).join(' · ')+'</p>';
 h+=L.map(id=>{const d=IT[id],own=ogHave(id),tg=O.t===id,c=ORGCOST[d.s];return row(icI(id)+`<span style="color:${own?'#9ad8ff':'#bbb'}">${own?'✓ ':''}${d.n}</span> <span class="lv">Lv ${d.lv}</span>`,SL[d.s]+' · '+eqInfo(d),own?'':`<button data-a="ogt" data-v="${id}" class="${tg?'on':''}">${tg?'เป้าอยู่':'ตั้งเป้า'}</button><button data-a="ogb" data-v="${id}">แลก ${c}</button>`)}).join('');
 return h}
// ---------- หอคอย v2 ----------
const TWAF=[{k:'fast',n:'ว่องไว',d:'มอนเร็วขึ้น 40%'},{k:'tough',n:'หนังเหนียว',d:'HP มอน +60%'},{k:'fury',n:'บ้าคลั่ง',d:'มอนตีแรง +35%'},{k:'horde',n:'ฝูงใหญ่',d:'มอนมากขึ้นครึ่งหนึ่ง'},{k:'regen',n:'ฟื้นตัว',d:'มอนฟื้น HP 3%/วิ'},{k:'blast',n:'ระเบิดตาย',d:'มอนระเบิดเมื่อตาย อย่ายืนชิด'},{k:'gold',n:'ทองไหล',d:'เงินและตรา x2'}];
function twAffix(t){const f=t.f,n=f>=90?3:f>=45?2:f>=15?1:0,ks=TWAF.map(a=>a.k),pk=[];while(pk.length<n){const k=ks[RI(0,ks.length-1)];if(!pk.includes(k))pk.push(k)}t.afx=pk;if(!n)return;
 const T=Math.min(150,4+f*2);if(pk.includes('horde')){const pool=twPool(T),sc=1+Math.max(0,f-73)*.07,k=Math.ceil(Math.min(16,5+Math.floor(f/3))*.5);for(let i=0;i<k;i++){const m=spawnAround(pool[RI(0,pool.length-1)],200,400);m.tw=1;m.agg=1;m.hp=m.mhp=Math.round(m.mhp*sc);m.atk=Math.round(m.atk*sc)}}
 for(const m of RT.mobs){if(!m.tw||m.dead)continue;if(pk.includes('fast'))m.d=Object.assign({},m.d,{spd:(m.d.spd||60)*1.4});if(pk.includes('tough'))m.hp=m.mhp=Math.round(m.mhp*1.6);if(pk.includes('fury'))m.atk=Math.round(m.atk*1.35)}
 msg('คำสาปชั้น '+f+': '+pk.map(k=>TWAF.find(a=>a.k===k).n).join(' · ')+' (ตรา +'+pk.length*25+'%)','#e0a0ff')}
function twBoss(T,sc){const ids=Object.keys(MB).filter(id=>{const d=MB[id];return d.boss&&!d.n2&&!d.wb&&!/^mini_/.test(id)&&(id!=='o_origin'||T>=150)});if(!ids.length)return false;
 const near=ids.sort((a,b)=>Math.abs(MB[a].lv-T)-Math.abs(MB[b].lv-T)).slice(0,3),id=near[RI(0,near.length-1)],m=spawnAround(id,220,320);m.tw=1;m.twb=1;m.agg=1;m.hx=null;
 const f=RT.tw.f;m.hp=m.mhp=Math.round(Math.max(m.mhp*sc*.5,pkDps()*40*Math.min(4,1+Math.max(0,f-60)*.025)));m.atk=Math.round(m.atk*sc);ban('ชั้น '+f+': บอส '+m.d.n+'!');RT.shk=10;return true}
function twReward(f){const t=RT.tw||{},A=t.afx||[],n=Math.max(1,Math.round((1+Math.floor(f/10))*(1+.25*A.length)*(A.includes('gold')?2:1)*(f%10===0?4:1)*(typeof tarotK==='function'&&tarotK()==='tower'?2:1)));addItem('twmark',n);msg('ตราหอคอย +'+n+' (มี '+fmt(cnt('twmark'))+')','#9ad8ff');if(A.includes('gold'))dropLoot('zeny',P.x,P.y+20,Math.round(f*900))}
{const _tt=twTick;let lt=0;twTick=function(...a){try{const t=RT.tw;if(t&&t.st==='fight'&&(t.afx||[]).includes('regen')){const dt=Math.min(.5,Math.max(0,gt-lt));for(const m of RT.mobs)if(m.tw&&!m.dead&&m.hp<m.mhp)m.hp=Math.min(m.mhp,m.hp+m.mhp*.03*dt)}lt=gt}catch(e){}return _tt(...a)}}
TITLES.push({id:'t_tw50',n:'ผู้ไต่เมฆ',d:'ผ่านหอคอยชั้น 50',c:()=>(P.twBest||0)>=50,b:{atkPct:2,matkPct:2,hpPct:2}},
 {id:'t_tw80',n:'ผู้เหยียบฟ้า',d:'ผ่านหอคอยชั้น 80',c:()=>(P.twBest||0)>=80,b:{atkPct:4,matkPct:4,hpPct:4}},
 {id:'t_tw100',n:'จ้าวหอคอย',d:'ผ่านหอคอยชั้น 100',c:()=>(P.twBest||0)>=100,b:{atkPct:6,matkPct:6,hpPct:6,str:3,agi:3,vit:3,int:3,dex:3,luk:3}},
 {id:'t_tw150',n:'ผู้อยู่เหนือจุดจบ',d:'ผ่านหอคอยชั้น 150',c:()=>(P.twBest||0)>=150,b:{atkPct:9,matkPct:9,hpPct:9,str:5,agi:5,vit:5,int:5,dex:5,luk:5}},
 {id:'t_origin',n:'ผู้สืบทอดต้นกำเนิด',d:'ปราบผู้พิทักษ์ผลึกต้นกำเนิด',c:()=>(P.mvp&&P.mvp.o_origin)||P.ogBoss,b:{atkPct:5,matkPct:5,hpPct:5,boss:5}},
 {id:'t_ogset',n:'ร่างต้นกำเนิด',d:'ใส่ชุดต้นกำเนิดครบ 6 ชิ้น',c:()=>ogCount()>=6,b:{str:4,agi:4,vit:4,int:4,dex:4,luk:4}});
mw('kill',function(next,m,...a){const r=next(m,...a);try{if(m&&m.d&&m.d.id==='o_origin')P.ogBoss=1}catch(e){}return r});
// ---------- แมพใหม่: ใจกลางผลึกต้นกำเนิด ----------
const OGM=(()=>{try{const base=MAPS.findIndex(m=>m.n==='บัลลังก์กระดูก');if(base<0)return -1;const i=MAPS.length;
 const m={n:'ใจกลางผลึกต้นกำเนิด',lv:'150+',g:'#333',g2:'#2c2c2c',dk:['crystal','pillar','crystal','rock','vent'],tc:'#24324a',mobs:[['o_knight',6],['o_mage',6],['o_hunter',6],['o_assn',6],['o_priest',5],['o_guard',4]],mvp:'o_origin',night:'o_echo',sz:1400,minLv:140,nx:1};
 m.portals=[{x:700,y:1385,to:base,tx:700,ty:80}];MAPS.push(m);MAPS[base].portals.push({x:700,y:15,to:i,tx:700,ty:1320});
 GTH[i]=GTH[11];AMBK[i]='spark';TINT[i]='rgba(60,150,255,.16)';LORE[i]='ใต้บัลลังก์กระดูกคือหัวใจของผลึกต้นกำเนิดที่แตกสลาย ทุกเศษที่แตกออกจำร่างวีรชนที่เคยมาถึงที่นี่ และผู้พิทักษ์ผลึกยังไม่ยอมให้ใครแตะต้องมัน';
 if(typeof buildMinis==='function')try{buildMinis()}catch(e){}
 try{if(P&&P._pm&&MAPS[P._pm[0]]){const[pm,px,py]=P._pm;delete P._pm;setTimeout(()=>{try{enterMap(pm,px,py)}catch(e){}},0)}}catch(e){}
 return i}catch(e){console.error('origin map',e);return -1}})();
// ---------- ภาค 3: ทวีปสนธยา → ใจกลางผลึก ----------
(()=>{try{const g=TITLES.find(t=>t.id==='t_guard'),a2=STORY.length-1;if(g)g.c=()=>P.story>=a2;
 const last=STORY[a2];last.d+=' ...แต่แล้ว ผลึกส่งเสียงครั้งสุดท้าย มันดังมาจากทางเหนือ ข้ามห้วงอเวจีไปยังทวีปที่ไม่มีใครกลับมา (ไปถึง Lv 100 เพื่อเริ่มภาค 3)';last.g={k:'lv',n:100};last.r={e:.3,z:300000,i:[['twmark',30]]};
 const K=(t,d,m,n,z,i)=>({t,d,g:{k:'kill',m,n},r:{e:.5,z,i}}),V=(t,d,m,z,i)=>({t,d,g:{k:'mvp',m},r:{e:.8,z,i}});
 STORY.push(K('ภาค 3 · เถ้าที่ยังร้อน','ทุ่งเถ้าสงครามคือประตูสู่ทวีปสนธยา ทหารหนีทัพปล้นทุกคนที่ผ่าน เคลียร์ทางให้โล่ง','n_gsword',40,400000,[['duskcore',3]]),
  V('ขุนศึกผู้รอคู่ต่อสู้','บรากาไม่ได้อยากได้ทอง เขาอยากได้คนที่ล้มเขาได้ ไปให้เขาสมใจ','n_swarlord',600000,[['twmark',40]]),
  K('ค่าผ่านทางของคนตาย','โรนินไร้นายรับจ้างเก็บค่าผ่านทางให้ท่าเรือวิญญาณ ไล่พวกมันไปให้หมด','n_sronin',40,500000,[['duskcore',3]]),
  V('กัปตันผู้จมน้ำ','มาร์ลาถือเศษผลึกไว้ในกล่องที่จมอยู่ใต้ท่าเรือ เอามันมาให้ได้','n_spirate',700000,[['twmark',40]]),
  K('บทสวดที่ไม่มีใครฟัง','ผู้แสวงบุญไร้หน้าเดินวนรอบอารามจันทราดับ พวกมันคือคนที่สวดจนลืมชื่อตัวเอง ปลดปล่อยพวกมัน','n_spilgrim',40,600000,[['duskcore',4]]),
  V('สุริยเทพผู้หลงทาง','แท่นบูชาของอารามดูดแสงจากเศษผลึก สุริยเทพยึดมันไว้ ล้มเขาแล้วดับแท่นบูชา','n_ssunmage',800000,[['twmark',50],['sc4',1]]),
  K('นักล่าที่กลายเป็นเหยื่อ','ในป่าโลหิตราตรี นักล่าแวมไพร์คลั่งไล่ฆ่าทุกสิ่งที่ขยับ หยุดพวกมันก่อนที่ป่าจะกลืนพวกมันเพิ่ม','n_svhunter',40,700000,[['duskcore',4]]),
  V('ราชสำนักในความมืด','เจ้าชายผู้ถูกเนรเทศรู้ทางลงสู่ใจกลางผลึก แต่เขาจะบอกเฉพาะคนที่ชนะเขาเท่านั้น','n_sprince',900000,[['twmark',50]]),
  K('อัศวินผู้คลั่ง','ทางสู่บัลลังก์กระดูกมีอัศวินคลั่งโลหิตเฝ้าอยู่ ฝ่าพวกมันไป','n_hcknight',40,800000,[['duskcore',5]]),
  V('บัลลังก์ของผู้ท้าชิง','ราชากระดูกนิรันดร์นั่งทับประตูสู่ใจกลางผลึก ทำให้เขาลุกขึ้นจากบัลลังก์ให้ได้','n_sboneking',1200000,[['twmark',60],['sc4',1]]),
  K('เศษที่จำวีรชน','ใต้บัลลังก์คือใจกลางผลึกต้นกำเนิด เศษผลึกที่นั่นจำร่างอัศวินที่เคยมาถึง ทำลายพวกมันเพื่อเปิดทาง (ต้อง Lv 140)','o_knight',50,1000000,[['twmark',60]]),
  V('ผู้พิทักษ์ผลึกต้นกำเนิด','ผู้พิทักษ์ไม่ได้ชั่วร้าย มันแค่ไม่เชื่อว่าใครจะคู่ควรกับผลึก พิสูจน์ให้มันเห็น','o_origin',2000000,[['twmark',120],['sc4',2],['evost',2]]),
  {t:'ผู้สืบทอด',d:'ผู้พิทักษ์ยอมรับเจ้าแล้ว แต่ผลึกบอกว่าหอคอยไร้จุดจบคือที่ที่มันเก็บความทรงจำของวีรชนทุกคนไว้ ขึ้นไปให้ถึงชั้น 100',g:{k:'tw',n:100},r:{e:.5,z:3000000,i:[['twmark',200]]}},
  {t:'เหนือจุดจบ',d:'เจ้าคือผู้สืบทอดผลึกต้นกำเนิด ล่าชุดต้นกำเนิดให้ครบ ไต่หอคอยให้สูงกว่าทุกคน และครองทวีปสนธยา เรื่องราวต่อจากนี้เป็นของเจ้า'})}catch(e){console.error('act3',e)}})();
{const _r=sReady;sReady=function(){const c=STORY[P.story];if(c&&c.g){if(c.g.k==='lv')return PL()>=c.g.n;if(c.g.k==='tw')return(P.twBest||0)>=c.g.n}return _r()}}
{const _g=sgoal;sgoal=function(c){if(c&&c.g){if(c.g.k==='lv')return'ไปถึง Lv '+c.g.n+' (ตอนนี้ '+PL()+')';if(c.g.k==='tw')return'ผ่านหอคอยชั้น '+c.g.n+' (สูงสุด '+(P.twBest||0)+')'}return _g(c)}}
// ---------- UI: หอคอย + กระดานล่า ----------
{const _w=WIN.tower;WIN.tower=()=>{const tb=RT.tab==='hunt'?'hunt':'tw',T=tabs([['tw','หอคอย'],['hunt','กระดานล่า']],tb);if(tb==='hunt')return['กระดานล่าต้นกำเนิด',T+ogHTML()];
 const[t,h]=_w();const b=P.twBest||0;return[t,T+h.replace('</p>',` · ตราหอคอย <b>${fmt(cnt('twmark'))}</b></p><p class="sub">ชั้น 15+ มีคำสาปสุ่ม (ชั้น 45+ สองอย่าง, 90+ สามอย่าง) ยิ่งสาปยิ่งได้ตราเยอะ · ทุก 10 ชั้น (20+) เจอบอสจริง · มอนเก่งขึ้นตามชั้นถึง Lv 150 แล้วโหดต่อไม่มีเพดาน · ฉายาที่ชั้น 50/80/100/150</p>`)]}}
mw('act',function(next,a,v){if(a==='ogt'){const O=ogS();O.t=O.t===v?null:v;if(O.t)msg('ตั้งเป้า: '+IT[v].n+' — ดรอปครั้งหน้ามีโอกาส 50% เป็นชิ้นนี้','#9ad8ff');refresh();return}if(a==='ogb'){ogBuy(v);refresh();return}return next(a,v)});
try{if(window.__T)window.__T.ev=s=>eval(s)}catch(e){}
