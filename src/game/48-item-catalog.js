// ===== ITEM CATALOG: tier-true stats; 1,050 fixed named items per job line; full boss/mini-boss sets (rare); 180 secret legendaries =====
GRN[6]='ตำนานลับ';GRC[6]='#ff4ae0';
const TM=[1,1.18,1.4,1.68,2.02,2.45,3],TQ=[1,1.15,1.35,1.6,1.9,2.3,2.9],TNA=[[0,0],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7]];
const CFAM=['sword','mage','archer','acol','thief','merch'],CFN={sword:'สายนักดาบ',mage:'สายนักเวท',archer:'สายพรานธนู',acol:'สายผู้รับใช้แสง',thief:'สายจอมโจร',merch:'สายพ่อค้า',novice:'โนวิซ'};
const CATD={},CIDX={},BSET={},SEC=[];
{const _gb=gBase,mm={};gBase=function(s,wt,il){const k=s+'|'+wt+'|'+il;return k in mm?mm[k]:(mm[k]=_gb(s,wt,il))}}
function famW(fam){const kids=Object.keys(JOBS).filter(k=>JOBS[k].t<3&&line(k).includes(fam));const w=[...new Set(kids.flatMap(k=>JOBS[k].w||[]))].filter(w=>GWN[w]&&(w!=='dagger'||fam==='thief'||fam==='novice'));return w.length?w:['sword']}
function seeded(n){let sd=n>>>0;return()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296}}
function mkGear(rnd,il,rar,fam,o={}){const RR=(a,b)=>a+rnd()*(b-a),RI2=(a,b)=>Math.floor(RR(a,b+.999));il=Math.max(1,Math.min(99,il|0));const W=GFW[fam]||GFW.novice,wts=famW(fam),mx=o.m||1;
 const s=o.s||(rnd()<.45?'w':['a','h','sh','g','f','r'][RI2(0,5)]),wt=s==='w'?(o.wt||wts[RI2(0,wts.length-1)]):null;
 const d={t:'eq',s,gen:1,gr:rar,il,fam,lv:Math.max(1,il-3),b:{},sl:s==='w'?(rar<=1?2:1):1};if(wt)d.wt=wt;if(s==='w'&&TWOH.includes(wt))d.sl++;d._b2=1;
 const f=TM[rar]*mx*RR(.96,1.04);if(s==='w'){if(wt==='staff'){d.atk=Math.round((6+il*1.1)*f);d.matk=Math.round((10+il*2.4)*f)}else d.atk=Math.round((8+il*2.1)*(GWK[wt]||1)*f)}else if(GSK[s])d.def=Math.max(1,Math.round((1+il*.16)*GSK[s]*f));
 const nA=RI2(TNA[rar][0],TNA[rar][1])+(s==='r'?1:0),keys=Object.keys(W),tot=keys.reduce((a,k)=>a+W[k],0),pick=()=>{let r=rnd()*tot;for(const k of keys){r-=W[k];if(r<=0)return k}return keys[0]},gen=new Set();let g=0;
 while(gen.size<nA&&g++<60){const k=rnd()<.85?pick():GAF[Math.floor(rnd()*GAF.length)][0];if(['ls','red','expb','drop'].includes(k)&&rar<2)continue;gen.add(k)}
 const q=TQ[rar]*mx,val=k=>{const x=q*RR(.92,1.08);switch(k){case'str':case'agi':case'vit':case'int':case'dex':case'luk':return Math.max(1,Math.round((1+il/10)*x));case'atk':case'matk':return Math.max(2,Math.round(il*.7*x));case'def':case'mdef':return Math.max(1,Math.round(il*.1*x));case'hit':case'flee':return Math.max(2,Math.round((2+il*.25)*x));case'hpr':case'spr':return Math.max(1,Math.round((1+il*.2)*x));case'ls':return Math.max(1,Math.round(1.5*x));case'expb':case'spd':case'red':return Math.max(1,Math.round(3*x));default:return Math.max(1,Math.round(4*x))}};
 for(const k of gen)d.b[k]=val(k);d.base=gBase(s,wt,il);d.p=Math.round((40+il*il*1.5)*(1+rar*.9)*mx);d._af=[...gen];return d}
const SER=['รุ่งอรุณ','สนธยา','พายุทราย','หิมะแรก','ฤดูเก็บเกี่ยว','ราตรีพราว','ภูผาเงียบ','ธารใส','ไฟป่า','ลมเหนือ','เมฆหมอก','ทะเลลึก','ดาวตก','จันทร์เสี้ยว','ตะวันบ่าย','ผืนทราย','ป่าดิบ','หุบเขาลึก','ทุ่งดอกไม้','บึงพราย','ปราการเก่า','วิหารร้าง','กองคาราวาน','ท่าเรือ','ตลาดน้ำ','หมู่บ้านไกล','เหมืองร้าง','นักเดินทาง','ทหารยาม','องครักษ์'];
const ROM=['','II','III','IV','V','VI','VII','VIII','IX','X'];
// 1) 1,050 named items per line, 6 tiers, iLv 1-99, every slot/weapon type
{const CNT=[260,260,220,170,110,30];CFAM.forEach((fam,fi)=>{const rnd=seeded(777000+fi*7919),used=new Set();CIDX[fam]=[[],[],[],[],[],[],[]];let i=0;
 CNT.forEach((n,rar)=>{for(let j=0;j<n;j++){const il=1+Math.round(j*98/Math.max(1,n-1)),d=mkGear(rnd,il,rar,fam);const A=k=>GAF.find(a=>a[0]===k)||['','',''],af=d._af,base=d.s==='w'?GWN[d.wt]:GSN[d.s];
  let nm=`${base}${GMAT(il)}${af[0]?A(af[0])[1]:''} ${af[1]?'แห่ง'+A(af[1])[2]:SER[Math.floor(rnd()*SER.length)]}`;let k2=nm,r=1;while(used.has(k2))k2=nm+' '+ROM[Math.min(9,r++)]+(r>9?r:'');used.add(k2);
  delete d._af;d.n=k2;d.cat=1;d.id='k'+fam[0]+fam[1]+'_'+(i++);CATD[d.id]=d;CIDX[fam][rar].push(d.id)}})})}
// 3) 180 secret legendaries, 30 per line: tier 6, hidden until found, six different sources
const SECW=['นิรนาม','ต้องสาป','ลืมเลือน','ศักดิ์สิทธิ์','จันทร์ดับ','โลกันตร์','ปฐมกาล','อนันตกาล','สุญญตา','ไตรภพ'],SECS=['มอนทั่วไป (โอกาสต่ำมาก)','MVP','มินิบอส','ผู้เล่นระดับเทพใน PK','หีบสมบัติ','หอคอย/ดันเจี้ยน'];
CFAM.forEach((fam,fi)=>{const rnd=seeded(990000+fi*104729);for(let j=0;j<30;j++){const il=10+Math.round(j*89/29),d=mkGear(rnd,il,6,fam,{m:1.05});const base=d.s==='w'?GWN[d.wt]:GSN[d.s];
 d.n=`${base}${UEP[(fi*30+j*7)%UEP.length]}${SECW[(j+fi)%SECW.length]}`;delete d._af;d.sec=1;d.x=1;d.src=(j+fi)%6;d.hue=Math.floor(rnd()*360);d.lv=Math.max(1,il-2);d.p*=3;d.id='s'+fam[0]+fam[1]+'_'+j;CATD[d.id]=d;SEC.push(d.id)}});
// 2) every MVP + mini-boss gets a full set (6 armour slots + one weapon per job line); built after mini-bosses exist
function hueOf(c){try{const[r,g,b]=rgb(c).map(v=>v/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(!d)return 0;let h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;return Math.round((h*60+360)%360)}catch(e){return 0}}
function buildBossSets(){Object.keys(MB).forEach(bid=>{const B=MB[bid];if(!(B.boss||B.mini)||/^(pk_|ar_|cs_)/.test(bid)||BSET[bid])return;const rnd=seeded([...bid].reduce((a,c)=>a*31+c.charCodeAt(0),7)>>>0),rar=B.boss?5:4,il=Math.max(5,Math.min(99,B.lv)),L=[];
 const nm=B.n.replace(/^(ราชา|จ้าว|ขุน|ผู้คุม|หัวหน้า)?/,'');
 ['h','a','sh','g','f','r'].forEach(s=>{const fam=CFAM[Math.floor(rnd()*6)],d=mkGear(rnd,il,rar,fam,{s,m:1.06});d.fam='novice';d.n=GSN[s]+B.n;L.push(d)});
 CFAM.forEach(fam=>{const w=famW(fam),d=mkGear(rnd,il,rar,fam,{s:'w',wt:w[Math.floor(rnd()*w.length)],m:1.06});d.n=GWN[d.wt]+B.n;L.push(d)});
 L.forEach((d,i)=>{delete d._af;d.bs=bid;d.x=1;d.b.boss=(d.b.boss||0)+(B.boss?12:8);d.hue=hueOf(B.col||'#888');d.lv=Math.max(1,il-2);d.p*=2;d.id='b_'+bid+'_'+i;CATD[d.id]=d});BSET[bid]=L.map(d=>d.id)})}
{const _bm=buildMinis;buildMinis=function(...a){const r=_bm(...a);try{buildBossSets();catReg()}catch(e){console.error(e)}return r}}
// rescale the 100 uniques so they sit above their tier like everything else
UNIQ.forEach(u=>{const d=IT[u],fb=TM[d.gr]*1.08/(1.25+d.gr*.08),fq=TQ[d.gr]*1.08/(d.gr===5?2:1.7);if(d.atk)d.atk=Math.round(d.atk*fb);if(d.matk)d.matk=Math.round(d.matk*fb);if(d.def)d.def=Math.round(d.def*fb);for(const k in d.b)d.b[k]=Math.max(1,Math.round(d.b[k]*fq))});
// items live outside IT until owned (keeps shops/pools/icon warmup fast); register what the save already holds
function catUse(id){if(!IT[id]&&CATD[id])IT[id]=CATD[id];return IT[id]?id:null}
function catReg(){try{const js=JSON.stringify([P.inv,P.eq,P.pkStash,P.store||null,P.stall||null,P.limbo||null]);(js.match(/"(k[a-z]{2}_\d+|s[a-z]{2}_\d+|b_[a-z0-9_]+?_\d+)"/g)||[]).forEach(q=>catUse(q.slice(1,-1)))}catch(e){}}
function fdMark(id){const d=IT[id]||CATD[id];if(!d||!(d.cat||d.sec||d.bs))return;P.fd=P.fd||{};if(P.fd[id])return;P.fd[id]=1;if(d.sec){ban('✦ ค้นพบตำนานลับ! '+d.n);fx(P.x,P.y,110,GRC[6],1.2);RT.shk=8}else if(d.bs)ban('ของบอส: '+d.n+'!')}
{const _ai=addItem;addItem=function(id,...a){if(CATD[id])catUse(id);const r=_ai(id,...a);try{fdMark(id)}catch(e){}return r}}
{const _dl=dropLoot;dropLoot=function(id,...a){if(CATD[id])catUse(id);return _dl(id,...a)}}
function catPick(il,rar,fam){const A=(CIDX[fam]||CIDX.sword)[Math.min(5,rar)];if(!A||!A.length)return null;let L=A.filter(id=>Math.abs(CATD[id].il-il)<=6);if(!L.length)L=A.slice().sort((a,b)=>Math.abs(CATD[a].il-il)-Math.abs(CATD[b].il-il)).slice(0,3);return catUse(L[RI(0,L.length-1)])}
{const _g=genItem;genItem=function(il,rar,fam,boss){if(!boss&&Math.random()<.7){const id=catPick(il,rar,fam||gFam());if(id)return id}return _g(il,rar,fam,boss)}}
function secDrop(src,lv,x,y){let L=SEC.filter(id=>CATD[id].src===src&&Math.abs(CATD[id].il-lv)<=12);if(!L.length)L=SEC.filter(id=>CATD[id].src===src).sort((a,b)=>Math.abs(CATD[a].il-lv)-Math.abs(CATD[b].il-lv)).slice(0,3);if(!L.length)return;const own=L.filter(id=>CATD[id].fam===gFam()),P2=own.length&&Math.random()<.6?own:L,id=P2[RI(0,P2.length-1)];catUse(id);dropLoot(id,x,y,1);fx(x,y,100,GRC[6],1.1);msg('✦ มีแสงประหลาดพุ่งออกมา...','#ff9af0')}
function bsDrop(m){const L=BSET[m.d.id];if(!L)return;const own=L.filter(id=>{const d=CATD[id];return d.s!=='w'||d.fam===gFam()}),P2=Math.random()<.7?own:L,id=P2[RI(0,P2.length-1)];catUse(id);dropLoot(id,m.x,m.y,1);fx(m.x,m.y,90,GRC[CATD[id].gr],1);ban('ของบอส: '+CATD[id].n+'!')}
{mw('kill',function(_k,m){const r=_k(m);try{if(!m||m.pkk)return r;const d=m.d,inst=P.map===TWI||P.map===DGI;
 if(d.boss){if(Math.random()<.10)bsDrop(m);if(Math.random()<.015)secDrop(1,m.lv,m.x,m.y)}
 else if(d.mini){if(Math.random()<.03)bsDrop(m);if(Math.random()<.005)secDrop(2,m.lv,m.x,m.y)}
 else if(Math.random()<(inst?.001:.0002))secDrop(inst?5:0,m.lv,m.x,m.y)}catch(e){}return r})}
{const _pk=pkKill;pkKill=function(m){const r=_pk(m);try{if(m.fh&&m.tier==='god'&&Math.random()<.03)secDrop(3,m.lv,m.x,m.y)}catch(e){}return r}}
{const _c=chest;chest=function(x,y,lv,tier,...a){const r=_c(x,y,lv,tier,...a);try{if(Math.random()<.015*(tier||1))secDrop(P.map===TWI||P.map===DGI?5:4,lv,x,y)}catch(e){}return r}}
{mw('eqInfo',function(_ei,d){let s=_ei(d);try{if(d&&(d.cat||d.bs||d.sec)){const fd=P.fd||{};
 if(d.sec)s=s.replace(' · ของบอส','').replace(/ค้นพบแล้ว [\d,]+ ชิ้น/,`✦ ตำนานลับ · ที่มา: ${SECS[d.src]} · ค้นพบ ${SEC.filter(i=>fd[i]).length}/${SEC.length}`);
 else if(d.bs){const L=BSET[d.bs]||[];s=s.replace(/ค้นพบแล้ว [\d,]+ ชิ้น/,`ชุด${MB[d.bs].n} · เก็บได้ ${L.filter(i=>fd[i]).length}/${L.length} ชิ้น · ดรอปยากจาก${MB[d.bs].boss?'MVP':'มินิบอส'}`)}
 else{const f=d.fam,n=CFAM.includes(f)?CIDX[f].flat().filter(i=>fd[i]).length:0;s=s.replace(/ค้นพบแล้ว [\d,]+ ชิ้น/,`สมุดไอเทม${CFN[f]||''} ${n}/1,050`)}}}catch(e){}return s})}
// item book
WIN.ibook=()=>{const fd=P.fd||{},T=['line','boss','sec'].includes(RT.tab)?RT.tab:'line';let h=tabs([['line','สายอาชีพ'],['boss','ของบอส'],['sec','ตำนานลับ']],T);
 const tc=(id)=>{const d=CATD[id];return`<span style="color:${GRC[d.gr]}">${esc(d.n)}</span>`};
 if(T==='line'){h+='<p class="sub">ทุกสายมี 1,050 ชิ้น · ระดับสูงกว่าที่เลเวลเดียวกันจะแรงกว่าเสมอ</p>';CFAM.forEach(f=>{const A=CIDX[f];h+=row(CFN[f]+' · '+A.flat().filter(i=>fd[i]).length+'/1,050',A.slice(0,6).map((L,r)=>`<span style="color:${GRC[r]}">${GRN[r]} ${L.filter(i=>fd[i]).length}/${L.length}</span>`).join(' · '),'')});
  h+='<p class="sub">ตัวคูณพลังตามระดับ: '+TM.map((m,r)=>`<span style="color:${GRC[r]}">${GRN[r]} ×${m}</span>`).join(' · ')+'</p>'}
 if(T==='boss'){h+='<p class="sub">MVP: ชุดระดับเทพ ดรอป 10% ต่อการล้ม · มินิบอส: ชุดระดับตำนาน ดรอป 3% · ชุดละ 12 ชิ้น (หมวก เกราะ โล่ ถุงมือ รองเท้า แหวน + อาวุธทุกสาย)</p>';Object.keys(BSET).sort((a,b)=>MB[a].lv-MB[b].lv).forEach(b=>{const L=BSET[b],n=L.filter(i=>fd[i]).length;h+=row((MB[b].boss?'MVP ':'มินิบอส ')+esc(MB[b].n)+' Lv'+MB[b].lv,`เก็บได้ ${n}/${L.length}`+(n?' · '+L.filter(i=>fd[i]).map(tc).join(', '):''),'')})}
 if(T==='sec'){const n=SEC.filter(i=>fd[i]).length;h+=`<p class="sub">ค้นพบ ${n}/${SEC.length} · ซ่อนอยู่จนกว่าจะเจอ · แรงกว่าระดับเทพ</p>`;SECS.forEach((sn,k)=>{const L=SEC.filter(i=>CATD[i].src===k);h+=`<h4>${sn} · ${L.filter(i=>fd[i]).length}/${L.length}</h4>`+L.map(i=>fd[i]?row(tc(i),'iLv '+CATD[i].il+' · '+CFN[CATD[i].fam],''):'').join('')+(L.some(i=>!fd[i])?`<p class="empty">??? × ${L.filter(i=>!fd[i]).length}</p>`:'')})}
 return['สมุดไอเทม',h]};
{const _m=WIN.menu;WIN.menu=()=>{const r=_m();return[r[0],r[1].replace('</div>',`<button class="tile" data-a="win" data-v="ibook"><img src="${GI('gem','#ff9af0')}" alt="">สมุดไอเทม</button></div>`)]}}
