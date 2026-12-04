// ===== goals / daily / login / secrets / pet bonds =====
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const LOGR=[['rpot',20],['z',3000],['fly',10],['ore',2],['branch',1],['sc1',3],['bbranch',1],['opot',20],['z',8000],['gpot',5],['ore2',2],['branch',2],['sc2',1],['sc3',1],['ypot',20],['z',15000],['cfire',2],['ore',4],['branch',3],['sc2',2],['bbranch',1],['wpot',10],['z',30000],['ore2',4],['rsk',1],['sc2',3],['branch',4],['bpot',10],['z',60000],['sc4',1]];
function dailyGen(){const near=Object.values(MB).filter(d=>!d.boss&&!d.mini&&!d.n2&&mapOf(d.id)>0).sort((a,b)=>Math.abs(a.lv-PL())-Math.abs(b.lv-PL())).slice(0,6),pk=a=>a[RI(0,a.length-1)];
 const pool=[{k:'kill',n:80},{k:'killm',m:pk(near).id,n:25},{k:'zeny',n:1500+PL()*60},{k:'skill',n:40},{k:'night',n:12},{k:'pot',n:10}].sort(()=>Math.random()-.5).slice(0,3);
 pool.forEach(t=>t.h=0);P.daily={d:today(),t:pool,cl:[0,0,0],all:0}}
function dailyTxt(t){return t.k==='kill'?'ปราบมอนอะไรก็ได้':t.k==='killm'?'ปราบ '+MB[t.m].n:t.k==='zeny'?'เก็บ Zeny จากมอน':t.k==='skill'?'ใช้สกิล':t.k==='night'?'ปราบมอนราตรี':'ใช้ยาฟื้นฟู'}
function dailyHit(k,v=1,m){if(!P.daily||P.daily.d!==today())return;P.daily.t.forEach((t,i)=>{if(t.k===k&&(!t.m||t.m===m)&&t.h<t.n){t.h=Math.min(t.n,t.h+v);if(t.h>=t.n)msg('ภารกิจรายวันสำเร็จ: '+dailyTxt(t),'#ffd36a')}})}
function dailyInit(){if(!P.daily||P.daily.d!==today())dailyGen();P.login=P.login||{last:'',day:0,tot:0};if(P.login.last!==today()){P.login.last=today();P.login.day=P.login.day%30+1;P.login.tot=(P.login.tot||0)+1;const r=LOGR[P.login.day-1];if(r[0]==='z')P.z+=r[1];else addItem(r[0],r[1]);setTimeout(()=>{ban('ล็อกอินวันที่ '+P.login.day);msg('รางวัลล็อกอินวันที่ '+P.login.day+': '+(r[0]==='z'?fmt(r[1])+' z':IT[r[0]].n+' ×'+r[1]),'#ffd36a')},1500)}}
function mapFor(lv){let best=1;MAPS.forEach((m,i)=>{if(m.town||m.secret||!m.lv)return;const[a]=m.lv.split('-').map(Number);if(a<=lv)best=i});return best}
function goTo(v){if(P.dead)return;hideWin(true);const[k,a]=v.split(':');
 if(k==='npc'){const n=NPC.find(n=>n.a===a);if(!n)return;if(!MAPS[P.map].town){enterMap(0,500,620);msg('วาร์ปกลับเมืองให้แล้ว','#bfe')}RT.npc=n;RT.tg=RT.mv=RT.pend=null;if(a==='story')P.met=1;return}
 let mi=k==='map'?+a:MAPS.findIndex(M=>!M.secret&&(M.mvp===a||(M.mobs||[]).some(x=>x[0]===a)));if(mi<0||!MAPS[mi])return msg('ยังหามอนตัวนี้ไม่เจอ ลองเดินสำรวจดูนะ','#f99');
 if(P.map!==mi){enterMap(mi,70,700);msg('พามาที่ '+MAPS[mi].n+' แล้ว','#bfe')}
 if(k==='kill')RT.q.push({t:gt+.4,f:()=>{let b=null,bd=1e9;RT.mobs.forEach(m=>{if(!m.dead&&m.d.id===a){const d=D(P,m);if(d<bd){bd=d;b=m}}});if(b){RT.tg=b;RT.mv=RT.npc=null;msg('กำลังไปหา '+b.d.n,'#bfe')}else msg('ยังไม่มี '+MB[a].n+' ในแมพ รอสักครู่หรือเดินสำรวจ','#f99')}})}
function nextGoal(){if(P.stp>=10)return['มีแต้มสเตตัส '+P.stp+' แต้ม แตะเพื่ออัป','win','st'];if(P.skp>0)return['มีแต้มสกิล '+P.skp+' แต้ม แตะเพื่ออัป','win','sk'];
 const J=JOBS[P.job];if((J.t===0&&P.jlv>=10)||(J.t===1&&P.jlv>=40))return['เปลี่ยนอาชีพได้แล้ว! แตะเพื่อไปหาปรมาจารย์อาชีพ','go','npc:job'];if(sReady())return['★ แตะเพื่อกลับไปหาผู้เฒ่าที่เมือง','go','npc:story'];
 if(P.daily&&P.daily.t.some((t,i)=>t.h>=t.n&&!P.daily.cl[i]))return['★ รับรางวัลภารกิจรายวัน','win','daily'];
 const q=pet();if(q&&q.bond>=50&&!q.aw&&q.pq!=null)return['ภารกิจภูต: ปราบ '+MB[q.id].n+' '+Math.min(q.pq,40)+'/40','win','pet'];
 const best=mapFor(PL());if(!MAPS[P.map].town&&best>P.map&&P.map<7&&best<7)return['เลเวลถึงแล้ว แตะเพื่อไปฟาร์มที่ '+MAPS[best].n+'','go','map:'+best];
 const sc=STORY[P.story];if(sc&&sc.g){const g=sc.g;if(P.story===0&&!P.met)return['เริ่มเนื้อเรื่อง: แตะเพื่อไปคุยกับผู้เฒ่าข้างน้ำพุ','go','npc:story'];if((g.k==='kill'||g.k==='mvp')&&g.m)return['บท '+(P.story+1)+': '+sgoal(sc)+' · แตะเพื่อไป','go','kill:'+g.m];return['บท '+(P.story+1)+': '+sgoal(sc)+(g.k==='job'?' · แตะเพื่อไปฟาร์ม':''),g.k==='job'?'go':'',g.k==='job'?'map:'+mapFor(PL()):'']}
 if(PL()>=10&&(!P.bkT||Date.now()-P.bkT>3*864e5))return['สำรองเซฟกันหาย (แตะเพื่อเปิด)','win','sys'];const d=P.daily&&P.daily.t.find(t=>t.h<t.n);if(d)return['รายวัน: '+dailyTxt(d)+' '+d.h+'/'+d.n,'win','daily'];return['ออกล่ามอนทองคำ และค้นหาความลับของแผ่นดิน','','']}
// secret classes
const SECRET={moonr:{c:()=>(P.nk||0)>=300,h:'ว่ากันว่าผู้ที่ล่าในความมืดนานพอ จะได้ยินเสียงเรียกจากดวงจันทร์'},soulb:{c:()=>(P.pets||[]).length>=6&&(P.pets||[]).some(q=>(q.bond||0)>=60),h:'วิญญาณที่ผูกพันกับเจ้า กำลังรอให้เจ้าฟังเสียงพวกมัน'},origin:{c:()=>P.story>=9&&(P.elk||0)>=3,h:'ผลึกที่เจ้าคืนให้แผ่นดิน ยังไม่ลืมผู้ที่แบกมันมา'},arcan:{c:()=>!!(P.hid&&P.hid.arcan),h:'กลิ่นสมุนไพรบางอย่าง ติดมือคนที่ไม่เคยหยุดปรุง'},gamb:{c:()=>!!(P.hid&&P.hid.gamb),h:'โชคชะตามักกระซิบกับคนที่กล้าเสี่ยงซ้ำแล้วซ้ำเล่า'},trackr:{c:()=>!!(P.hid&&P.hid.trackr),h:'แผ่นดินจะเปิดเผยความลับ ให้คนที่ขุดคุ้ยมันนานพอ'}};
const PSTORY={fire:['มันชอบนอนขดข้างกองไฟตอนเจ้าพักเสมอ','มันคาบถ่านร้อนมาให้เจ้า เหมือนอยากแบ่งของที่มันรักที่สุด','เปลวไฟของมันลุกโชนขึ้นทุกครั้งที่เจ้าตกอยู่ในอันตราย','มันเลือกเจ้า ไม่ใช่เพราะผลึกผนึก แต่เพราะเจ้าคือบ้านของมัน'],water:['มันชอบเล่นน้ำในบ่อแล้วสะบัดใส่เจ้า','คืนหนึ่งมันร้องเพลงเบาๆ คล้ายเสียงคลื่นที่บ้านเก่า','มันยืนขวางระหว่างเจ้ากับศัตรูโดยไม่ลังเล','ความเย็นของมันไม่ใช่ความห่างเหิน แต่คือความสงบที่มันมอบให้เจ้า'],earth:['มันชอบขุดดินหาหินสวยๆ มาวางไว้ข้างเท้าเจ้า','มันจำทางทุกเส้นที่เจ้าเคยเดิน','มันแบกบาดแผลแทนเจ้าโดยไม่บ่นสักคำ','แผ่นดินจำมันได้ และตอนนี้แผ่นดินก็จำเจ้าได้เช่นกัน'],wind:['มันวิ่งนำหน้าเจ้าตลอด แต่หันกลับมารอทุกครั้ง','มันพาลมเย็นมาให้ตอนเจ้าเหนื่อย','มันหายไปทั้งคืน แล้วกลับมาพร้อมกลิ่นทุ่งหญ้าที่เจ้าคิดถึง','ลมจะพัดไปทางไหนก็ได้ แต่มันเลือกพัดตามเจ้า'],holy:['มันเปล่งแสงอ่อนๆ ตอนเจ้านอนหลับ','มันปลอบเจ้าตอนที่เจ้าแพ้ โดยไม่ต้องพูดอะไร','แสงของมันสว่างขึ้นทุกครั้งที่เจ้าช่วยใคร','มันคือคำอธิษฐานที่ได้รับคำตอบ'],shadow:['มันชอบซ่อนอยู่ในเงาของเจ้า','มันเห็นสิ่งที่เจ้ามองไม่เห็น และเตือนเจ้าเสมอ','มันเคยถูกทิ้งไว้ในความมืด จนกระทั่งเจ้าเดินผ่านมา','ความมืดของมันไม่ได้น่ากลัวอีกแล้ว เพราะมีเจ้าอยู่ด้วย'],ghost:['บางครั้งมันลอยหายไปแล้วโผล่มาข้างหลังเจ้าอย่างขี้เล่น','มันจำชื่อของใครบางคนจากชาติก่อนไม่ได้ แต่จำชื่อเจ้าได้','มันไม่ยอมไปสู่ที่ชอบ เพราะยังอยากเดินทางกับเจ้า','สิ่งที่มันตามหามาตลอด คือใครสักคนที่มองเห็นมัน'],undead:['มันเดินกุกกักตามเจ้าไม่ห่าง','มันเก็บดอกไม้แห้งไว้ในซี่โครงเพราะเจ้าเคยชมว่าสวย','มันลืมไปแล้วว่าความเจ็บปวดคืออะไร แต่จำได้ว่าเจ้าใจดี','ชีวิตที่สองของมันมีความหมาย เพราะได้ใช้มันกับเจ้า'],neu:['มันชอบเดินตามเจ้าเหมือนลูกเป็ด','มันเรียนรู้ท่าทางของเจ้าและทำตามอย่างภูมิใจ','มันไม่เคยหนี แม้ศัตรูจะใหญ่กว่ามันสิบเท่า','สำหรับมัน เจ้าคือทั้งโลก']};
const NCS=16;
function navW(){const M=MAPS[P.map];if(RT.nwg===RT.gen&&RT.nw)return RT.nw;const N=Math.ceil(M.sz/NCS),W=new Uint8Array(N*N);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const cx0=x*NCS+NCS/2,cy0=y*NCS+NCS/2;W[y*N+x]=(blocked(cx0,cy0)||blocked(cx0-5,cy0)||blocked(cx0+5,cy0)||blocked(cx0,cy0-5)||blocked(cx0,cy0+5))?1:0}
 RT.nw={N,W};RT.nwg=RT.gen;return RT.nw}
function losOK(ax,ay,bx,by){const d=Math.hypot(bx-ax,by-ay),n=Math.ceil(d/5);for(let i=1;i<=n;i++){const t=i/n;if(blocked(ax+(bx-ax)*t,ay+(by-ay)*t))return false}return true}
function findPath(sx,sy,tx,ty){const{N,W}=navW(),ci=(x,y)=>cl(y/NCS|0,0,N-1)*N+cl(x/NCS|0,0,N-1);let s0=ci(sx,sy),g0=ci(tx,ty);
 if(W[g0]){let best=-1,bd=1e9;const gx=g0%N,gy=g0/N|0;for(let r=1;r<10&&best<0;r++)for(let yy=gy-r;yy<=gy+r;yy++)for(let xx=gx-r;xx<=gx+r;xx++){if(xx<0||yy<0||xx>=N||yy>=N)continue;const k=yy*N+xx;if(!W[k]){const d=Math.hypot(xx-gx,yy-gy);if(d<bd){bd=d;best=k}}}if(best<0)return null;g0=best}
 if(W[s0]){for(const k of[s0-1,s0+1,s0-N,s0+N,s0-N-1,s0-N+1,s0+N-1,s0+N+1])if(k>=0&&k<N*N&&!W[k]){s0=k;break}}
 const G=new Float32Array(N*N).fill(1e9),F=new Int32Array(N*N).fill(-1),C=new Uint8Array(N*N),H=[];const gx=g0%N,gy=g0/N|0;
 const hf=k=>{const dx=Math.abs(k%N-gx),dy=Math.abs((k/N|0)-gy);return Math.max(dx,dy)+.414*Math.min(dx,dy)};
 const push=(k,f)=>{H.push([f,k]);let i=H.length-1;while(i>0){const q=(i-1)>>1;if(H[q][0]<=H[i][0])break;[H[q],H[i]]=[H[i],H[q]];i=q}};
 const pop=()=>{const t=H[0],e=H.pop();if(H.length){H[0]=e;let i=0;for(;;){const l=i*2+1,r=l+1;let m=i;if(l<H.length&&H[l][0]<H[m][0])m=l;if(r<H.length&&H[r][0]<H[m][0])m=r;if(m===i)break;[H[m],H[i]]=[H[i],H[m]];i=m}}return t};
 G[s0]=0;push(s0,hf(s0));let it=0,found=false;
 while(H.length&&it++<9000){const[,k]=pop();if(C[k])continue;C[k]=1;if(k===g0){found=true;break}const x=k%N,y=k/N|0;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=N||ny>=N)continue;const nk=ny*N+nx;if(W[nk]||C[nk])continue;if(dx&&dy&&(W[y*N+nx]||W[ny*N+x]))continue;const ng=G[k]+(dx&&dy?1.414:1);if(ng<G[nk]){G[nk]=ng;F[nk]=k;push(nk,ng+hf(nk))}}}
 if(!found)return null;const L=[];for(let k=g0;k!==s0&&k>=0;k=F[k])L.push({x:(k%N)*NCS+NCS/2,y:(k/N|0)*NCS+NCS/2});L.reverse();
 const last=L[L.length-1];if(last&&!W[ci(tx,ty)])L[L.length-1]={x:tx,y:ty};
 const out=[];let ax=sx,ay=sy,i=0;while(i<L.length){let j=L.length-1;while(j>i&&!losOK(ax,ay,L[j].x,L[j].y))j--;out.push(L[j]);ax=L[j].x;ay=L[j].y;i=j+1}return out}
function navStep(goal){if(!(RT.forceNav>gt)&&losOK(P.x,P.y,goal.x,goal.y)){RT.path=null;return goal}
 const far=!RT.path||!RT.pathG||Math.hypot(RT.pathG.x-goal.x,RT.pathG.y-goal.y)>30;
 if(far&&gt>=(RT.pathT||0)){RT.pathT=gt+.35;RT.path=findPath(P.x,P.y,goal.x,goal.y);RT.pathG={x:goal.x,y:goal.y};if(!RT.path)return null}
 if(!RT.path||!RT.path.length)return goal;while(RT.path.length>1&&Math.hypot(RT.path[0].x-P.x,RT.path[0].y-P.y)<6)RT.path.shift();return RT.path[0]}
function nearest(o,max,nb){let b=null,bd=max;for(const m of RT.mobs){if(m.dead||(nb&&m.unr>gt)||(nb&&!m.agg&&(((m.d.boss||m.d.mini)&&!P.amvp)||m.bot||P.af[m.d.id]===false)))continue;const d=Math.hypot(m.x-o.x,m.y-o.y);if(d<bd){bd=d;b=m}}return b}

