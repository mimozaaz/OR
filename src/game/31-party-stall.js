// ===== PARTY (hired companions) + PLAYER STALL =====
const PROLE={tank:{n:'แทงก์',c:'#8ab8ff',d:'ยืนหน้า รับดาเมจแทนคุณ 30% (สนิท Lv5: 40%)'},heal:{n:'ฮีลเลอร์',c:'#b8ffb0',d:'ฮีลเมื่อเลือดคุณต่ำ ล้างพิษ/ไหม้/แช่แข็ง ให้บัฟ · ชุบชีวิตคุณได้ทุก 5 นาที (สนิท Lv5: 3 นาที)'},dps:{n:'ตัวตี',c:'#ffb08a',d:'ช่วยตีเป้าหมายเดียวกับคุณ (สนิท Lv5: โอกาสตี 2 ครั้ง)'}};
const ROSTER=[
 {n:'ธอร์น',role:'tank',j:'knight',bio:'อดีตองครักษ์เมืองล่ม พูดน้อย ยืนหน้าเสมอ',say:['อยู่หลังข้าไว้','มาอีกฝูงแล้ว','แผลแค่นี้ไม่ตายหรอก']},
 {n:'มาร์ก้า',role:'tank',j:'reaver',bio:'นักรบโลหิต ชอบให้มอนรุมตัวเอง',say:['มาเลย! มาทั้งฝูง!','เลือดเดือดดี','อย่าแย่งตัวที่ข้ายั่วไว้นะ']},
 {n:'ซิสเตอร์ลูน่า',role:'heal',j:'priest',bio:'นักบวชใจเย็น บ่นเก่งเวลาคุณไม่กินยา',say:['ระวังเลือดหน่อยสิ','ข้าอยู่นี่ ไม่ต้องกลัว','พักหายใจก่อนไหม']},
 {n:'บราเดอร์เคน',role:'heal',j:'exorcist',bio:'นักไล่ผีสายฮา ฮีลไปบ่นไป',say:['ฮีลฟรีนะ แต่ค่าจ้างไม่ฟรี','ผีตัวนี้หน้าตาแย่จัง','อย่าตายต่อหน้าข้าล่ะ']},
 {n:'เรน',role:'dps',j:'ranger',bio:'พรานป่ามือแม่น เกลียดการเดินเยอะ',say:['เป้าเดียวกัน รับทราบ','ลูกธนูยังเหลือเยอะ','ยิงแล้ว!']},
 {n:'ไอวี่',role:'dps',j:'wizard',bio:'จอมเวทขี้เบื่อ ชอบระเบิดเป็นวงกว้าง',say:['รวมฝูงให้หน่อย จะเผาทีเดียว','น่าเบื่อจัง ขอตัวใหญ่ๆ','ไฟมาแล้ว~']}];
const PT_DUR=1800,PT_MAX=2;
const ptBond=n=>Math.min(10,Math.floor(Math.sqrt(((P.pbond||{})[n]||0)/25)));
const ptNext=n=>{const l=ptBond(n);return l>=10?null:(l+1)*(l+1)*25};
const ptWage=()=>Math.round(150+PL()*PL()*7);
const ptBots=()=>RT.bots.filter(b=>b.pm);
const ptAct=role=>ptBots().find(b=>b.pm.role===role&&!(b.down>gt)&&!MAPS[P.map].town&&!P.dead);
function ptMk(pm){const R0=ROSTER.find(r=>r.n===pm.n),a=R(0,6.28);const lv=PL(),mhp=Math.round(200+lv*lv*(pm.role==='tank'?2.4:1.3));
 return{n:pm.n,j:R0.j,tier:'party',lv,pm,h:HAIR[ROSTER.indexOf(R0)%6],x:P.x+Math.cos(a)*50,y:P.y+Math.sin(a)*30,mode:'party',cd:R(.3,1),wt:0,fx:1,emT:R(20,40),hc:0,hp:mhp,mhp,look:null,dye:null,fam:null,say:gt+R(60,140)}}
function spawnParty(){RT.bots=RT.bots.filter(b=>!b.pm);if(P.map===ARI)return;(P.party||[]).forEach(pm=>{const b=ptMk(pm);for(let t=0;t<40&&blocked(b.x,b.y);t++){b.x=P.x+R(-60,60);b.y=P.y+R(-40,40)}RT.bots.push(b)})}
function ptTarget(){if(RT.tg&&!RT.tg.dead&&!RT.tg.tr&&D(RT.tg,P)<520)return RT.tg;let b=null,bd=360;for(const m of RT.mobs){if(m.dead||!m.agg)continue;const d=D(m,P);if(d<bd){bd=d;b=m}}return b}
function ptPow(b,mul){const l=b.lv,base=Math.max(S.atk||0,S.matk||0,l*4);return base*.4*mul*(1+ptBond(b.n)*.06)}
function ptHit(b,m,mul,col){let dm=Math.max(1,Math.round(ptPow(b,mul)*R(.85,1.15)-m.def*.5));hurt(m,dm,col,false,true)}
function updParty(b,dt,M){const pm=b.pm;b.lv=PL();if(b.down){if(gt<b.down)return;b.down=0;b.hp=Math.round(b.mhp*.5);b.x=P.x+R(-40,40);b.y=P.y+R(-30,30);msg(b.n+' กลับมาสู้ต่อแล้ว','#bfe8c0')}
 if(P.dead)return;const dp=D(b,P);if(dp>520){b.x=P.x-RT.face*40+R(-20,20);b.y=P.y+R(-20,20);fx(b.x,b.y,30,PROLE[pm.role].c,.4)}
 if(!M.town&&gt>b.say){b.say=gt+R(120,240);const R0=ROSTER.find(r=>r.n===b.n);msg(b.n+': '+R0.say[RI(0,R0.say.length-1)],'#bfe8c0')}
 b.hp=Math.min(b.mhp,b.hp+b.mhp*(M.town?.2:.01)*dt);
 const fo=pm.role==='tank'?{x:P.x+RT.face*42,y:P.y+8}:pm.role==='heal'?{x:P.x-RT.face*62,y:P.y+14}:{x:P.x-RT.face*34,y:P.y-38};
 const mv=(t,s)=>{if(D(b,t)>6){step(b,t.x,t.y,s*dt);b.mv=true;if(Math.abs(t.x-b.x)>2)b.fx=t.x<b.x?-1:1}};
 const tg=M.town?null:ptTarget();b.cd-=dt;
 if(pm.role==='heal'){const bl=ptBond(b.n);
  if(b.cd<=0){const tk=ptBots().find(x=>x.pm.role==='tank'&&!(x.down>gt));
   if(P.hp<S.maxhp*.7&&!M.town){const a=Math.round(S.maxhp*(.1+bl*.01));P.hp=Math.min(S.maxhp,P.hp+a);txt(P.x,P.y-60,'+'+fmt(a),'#7fe07f');fx(P.x,P.y,40,'#b8ffb0',.5);b.sw=gt;b.cd=3}
   else if(tk&&tk.hp<tk.mhp*.6){tk.hp=Math.min(tk.mhp,tk.hp+tk.mhp*.3);txt(tk.x,tk.y-60,'+ฮีล','#7fe07f');fx(tk.x,tk.y,36,'#b8ffb0',.5);b.sw=gt;b.cd=2.4}
   else if(!M.town&&(RT.pst.poison>gt||RT.pst.burn>gt||RT.pst.freeze>gt)&&gt>(b.cure||0)){RT.pst={};b.cure=gt+8;txt(P.x,P.y-60,'ล้างสถานะ','#fff2a0');fx(P.x,P.y,40,'#fff2a0',.5);b.sw=gt;b.cd=1.5}
   else if(!M.town&&tg&&(!RT.bf.bless||RT.bf.bless.t<gt+5)){RT.bf.bless={l:Math.min(5,2+Math.floor(bl/2)),t:gt+90};calc();txt(P.x,P.y-60,'บัฟพร','#fff2a0');fx(P.x,P.y,46,'#fff2a0',.6);b.sw=gt;b.cd=2}
   else if(tg&&D(b,tg)<260){ptHit(b,tg,.35,'#fff2a0');fx(tg.x,tg.y,26,'#fff2a0',.3);b.sw=gt;b.fx=tg.x<b.x?-1:1;b.cd=1.6}
   else b.cd=.4}
  mv(fo,P.dead?0:S.spd*1.05);return}
 if(tg){const rg=pm.role==='dps'?230:tg.r+34,d=D(b,tg);
  if(d>rg){mv(tg,S.spd*1.1)}else{b.fx=tg.x<b.x?-1:1;if(b.cd<=0){b.sw=gt;b.hc++;
   if(pm.role==='tank'){b.cd=1.1;ptHit(b,tg,.7,'#bcd8ff');if(b.hc%5===0){txt(b.x,b.y-62,'ยั่วยุ!','#8ab8ff');fx(b.x,b.y,120,'#8ab8ff',.5);for(const m of RT.mobs)if(!m.dead&&!m.d.boss&&D(m,b)<160)m.agg=1}}
   else if(b.j==='wizard'){b.cd=1.35;fx(tg.x,tg.y,60,'#ff9a5a',.4);for(const m of RT.mobs)if(!m.dead&&(m===tg||D(m,tg)<60))ptHit(b,m,m===tg?1.1:.55,'#ffb08a')}
   else{b.cd=.85;RT.fx.push({ar:1,x:b.x,y:b.y-22,x2:tg.x,y2:tg.y-12,t:0,d:.14});const t2=tg;RT.q.push({t:gt+.14,f:()=>{if(!t2.dead)ptHit(b,t2,1.15,'#ffd0a0');if(ptBond(b.n)>=5&&!t2.dead&&Math.random()<.3)ptHit(b,t2,1.15,'#ffd0a0')}})}}}}
 else mv(fo,S.spd*1.05)}
function ptTick(dt,M){if(!P||!P.party||!P.party.length||M.town||P.dead)return;
 for(const pm of P.party.slice()){pm.left-=dt;if(pm.left<=60&&!pm.warn){pm.warn=1;msg('สัญญาของ '+pm.n+' เหลือไม่ถึง 1 นาที (ต่อได้ที่สมาคมทหารรับจ้าง)','#ffd36a')}
  if(pm.left<=0){P.party.splice(P.party.indexOf(pm),1);RT.bots=RT.bots.filter(b=>b.pm!==pm);msg(pm.n+': หมดสัญญาแล้ว ไว้จ้างข้าใหม่นะ','#ffd36a');ban(pm.n+' หมดสัญญา')}}}
// hooks
{const _mh=mobHit;mobHit=function(m,mul,aoe){const tk=ptAct('tank');if(tk&&D(tk,P)<260&&!P.dead){const sh=ptBond(tk.n)>=5?.4:.3;_mh(m,mul*(1-sh),aoe);const a=Math.max(1,Math.round(m.atk*mul*sh*.55));tk.hp-=a;txt(tk.x,tk.y-50,a,'#ff9a9a');if(tk.hp<=0){tk.down=gt+18;tk.hp=0;msg(tk.n+' ล้มลง! (ลุกใน 18 วิ)','#f99');RT.shk=4}}else _mh(m,mul,aoe)}}
{const _die=die;die=function(){const h=ptAct('heal');if(h&&gt>(RT.resT||0)){RT.resT=gt+(ptBond(h.n)>=5?180:300);P.dead=false;calc();P.hp=Math.round(S.maxhp*.45);RT.pst={};fx(P.x,P.y,80,'#fff2a0',1);ban(h.n+' ชุบชีวิตคุณ!');msg(h.n+': ยังไม่ถึงเวลาตายหรอกนะ','#fff2a0');RT.hitT=gt;return}_die()}}
{const _k=kill;kill=function(m){_k(m);const L=ptBots().filter(b=>!(b.down>gt));if(!L.length)return;P.pbond=P.pbond||{};for(const b of L){const o=ptBond(b.n);P.pbond[b.n]=(P.pbond[b.n]||0)+(m.d.boss?20:m.d.mini?8:1);const n=ptBond(b.n);if(n>o){ban('สนิทกับ '+b.n+' Lv '+n+'!');msg(b.n+' สนิทกับคุณมากขึ้น (พลัง +6%)'+(n===5?' · ปลดล็อกความสามารถพิเศษ!':''),'#bfe8c0')}}}}
{const _em=enterMap;enterMap=function(i,x,y){_em(i,x,y);spawnParty()}}
{function botKill(b,m){const d=m.d;m.hp=0;m.dead=true;m.gone=1;m.dieT=gt;m.st={};m.bot=null;if(RT.tg===m){RT.tg=null;RT.pend=null}RT.shk=8;fx(m.x,m.y,120,(b.skin&&b.skin.aura)||'#ff6a4a',.9);
 if(d.boss){if(!m.sum)P.mvp[P.map]=Date.now()+10*60000;ban(b.n+' แย่ง MVP '+d.n+' ไปได้!');msg(b.n+' (Lv'+b.lv+') ลาสต์ฮิต '+d.n+' · บอสเกิดใหม่ใน 10 นาที','#ff9a7a')}
 else{if(!m.sum){P.minit=P.minit||{};P.minit[P.map]=Date.now()+180000}ban(b.n+' ปราบมินิบอส '+d.n+' ไปก่อน!')}
 b.emo='♪';b.emE=gt+3;txt(b.x,b.y-64,'ปราบได้!','#ffd36a',1);for(const o of RT.bots)if(o._as===m){o.mode=o._m||'fight';o._as=null}}
const _ub=updBots;updBots=function(dt,M){ptTick(dt,M);stlTick(dt);_ub(dt,M)}}

// ---- player stall ----
const STL_T=[{n:'ขายถูก',m:.9,p:.3},{n:'ราคาตลาด',m:1.4,p:.12},{n:'โก่งราคา',m:2.2,p:.04}];
const stlMax=()=>line(P.job).includes('merch')?12:10;
const stlVal=e=>{const d=IT[e.id];return d.t==='eq'?d.p*(1+(e.r||0)*.6)*(1+(e.q||0)*.35)*((e.c&&e.c.length)?1.5:1):d.p};
const stlPrice=s=>Math.max(1,Math.round(stlVal(s.e)*STL_T[s.t].m*(line(P.job).includes('merch')?1.1:1)));
const stlQty=s=>IT[s.e.id].t==='eq'?1:(s.e.q||1);
function stlRoll(s){const L=P.stall;if(!IT[s.e.id])return 0;if(Math.random()>=STL_T[s.t].p)return 0;const n=IT[s.e.id].t==='eq'?1:RI(1,Math.max(1,Math.ceil(stlQty(s)/3))),z=stlPrice(s)*n;
 if(IT[s.e.id].t==='eq')L.splice(L.indexOf(s),1);else{s.e.q-=n;if(s.e.q<=0)L.splice(L.indexOf(s),1)}
 P.z+=z;P.stE=(P.stE||0)+z;(P.stLog=P.stLog||[]).unshift({b:BOTN[RI(0,BOTN.length-1)],n:(n>1?n+'× ':'')+(IT[s.e.id].t==='eq'?itemName(s.e):IT[s.e.id].n),z});P.stLog.length=Math.min(P.stLog.length,10);return z}
function stlTick(dt){if(!P||!P.stall||!P.stall.length)return;RT.stlT=(RT.stlT||0)+dt;if(RT.stlT<20)return;RT.stlT=0;P.stT=Date.now();
 for(const s of P.stall.slice()){const z=stlRoll(s);if(z){msg('แผงของคุณ: '+P.stLog[0].b+' ซื้อ '+P.stLog[0].n+' +'+fmt(z)+' z','#ffd36a');txt(P.x,P.y-74,'+'+fmt(z)+' z','#ffd36a')}}if(RT.win==='stall')refresh()}
function stallOffline(){if(!P.stall||!P.stall.length||!P.stT)return;const el=Math.min(8*3600e3,Date.now()-P.stT),n=Math.floor(el/20000);if(n<1)return;let z=0,c=0;
 for(let i=0;i<n&&P.stall.length;i++)for(const s of P.stall.slice()){const a=stlRoll(s);if(a){z+=a;c++}}P.stT=Date.now();
 if(c){ban('ระหว่างที่คุณไม่อยู่ แผงขายได้ '+c+' ครั้ง');msg('แผงขายของ: ขายได้ '+c+' ครั้ง รวม +'+fmt(z)+' z ระหว่างออฟไลน์','#ffd36a')}}

// ---- windows ----
WIN.party=()=>{const L=P.party||[],w=ptWage();let h=`<p class="sub">จ้างเพื่อนร่วมทีมได้สูงสุด ${PT_MAX} คน · เลเวลเท่าคุณเสมอ · สัญญา 30 นาที <b>นับเฉพาะเวลานอกเมือง</b> · ยิ่งตีด้วยกันยิ่งสนิท (พลัง +6%/Lv สนิท สูงสุด Lv10) · คนเดิมจ้างใหม่ ความสนิทยังอยู่</p>`;
 h+='<h4>ทีมของคุณ</h4>'+(L.length?L.map((pm,i)=>{const b=ptBots().find(x=>x.pm===pm),bl=ptBond(pm.n),nx=ptNext(pm.n);return row(`<span style="color:${PROLE[pm.role].c}">[${PROLE[pm.role].n}]</span> ${pm.n} <span class="lv">สนิท Lv ${bl}</span>`,`เหลือ ${Math.ceil(pm.left/60)} นาที`+(b?` · HP ${fmt(b.hp)}/${fmt(b.mhp)}${b.down>gt?' (ล้มอยู่)':''}`:'')+(nx?` · สนิท ${(P.pbond||{})[pm.n]||0}/${nx}`:' · สนิทสูงสุด'),`<button data-a="ptyx" data-v="${i}" ${P.z>=w?'':'disabled'}>+30 นาที<br>${fmt(w)} z</button><button data-a="ptyf" data-v="${i}">ไล่ออก</button>`)}).join(''):'<p class="empty">ยังไม่มีใครในทีม</p>');
 h+='<h4>ทหารรับจ้างที่ว่าง</h4>'+ROSTER.map((r,i)=>{const hired=L.some(p=>p.n===r.n),bl=ptBond(r.n);return row(`<span style="color:${PROLE[r.role].c}">[${PROLE[r.role].n}]</span> ${r.n} <span class="lv">${JOBS[r.j].n}${bl?' · สนิท Lv '+bl:''}</span>`,r.bio+'<br>'+PROLE[r.role].d,hired?'<em>อยู่ในทีม</em>':`<button data-a="ptyh" data-v="${i}" ${L.length<PT_MAX&&P.z>=w?'':'disabled'}>จ้าง<br>${fmt(w)} z</button>`)}).join('');
 return['สมาคมทหารรับจ้าง · '+fmt(P.z)+' z',h]};
WIN.stall=()=>{const tb=RT.tab==='add'?'add':'shop',L=P.stall||[];let h=tabs([['shop','แผงของฉัน ('+L.length+'/'+stlMax()+')'],['add','ลงของขาย']],tb);
 h+=`<p class="sub">บอทจะแวะซื้อเรื่อยๆ ทุก 20 วินาที <b>ขายได้แม้ปิดเกม</b> (นับย้อนหลังสูงสุด 8 ชม.) · ขายถูก = ขายไว ราคาสูง = ขายช้า · ได้มากกว่าขายร้าน NPC ${line(P.job).includes('merch')?' · <b style="color:#ffd36a">สายพ่อค้า: 8 ช่อง ราคา +10%</b>':''} · รายได้รวม ${fmt(P.stE||0)} z</p>`;
 if(tb==='shop'){h+=L.length?L.map((s,i)=>row(icI(s.e.id)+(IT[s.e.id].t==='eq'?itemName(s.e):IT[s.e.id].n)+(stlQty(s)>1?' ×'+stlQty(s):''),STL_T[s.t].n+' · '+fmt(stlPrice(s))+' z/ชิ้น',`<button data-a="stlrm" data-v="${i}">เก็บคืน</button>`)).join(''):'<p class="empty">ยังไม่ได้ลงของ ไปที่แท็บ "ลงของขาย"</p>';
  if((P.stLog||[]).length)h+='<h4>ขายล่าสุด</h4>'+P.stLog.map(l=>`<p class="sub">${l.b} ซื้อ ${l.n} · +${fmt(l.z)} z</p>`).join('')}
 else{const I=P.inv.map((e,i)=>[e,i]).filter(([e])=>IT[e.id]&&IT[e.id].p>0);h+=L.length>=stlMax()?'<p class="empty">แผงเต็มแล้ว</p>':I.length?I.map(([e,i])=>{const v=stlVal(e),q=IT[e.id].t==='eq'?1:(e.q||1);return row(icI(e.id)+(IT[e.id].t==='eq'?itemName(e):IT[e.id].n)+(q>1?' ×'+q:''),'ขายร้าน NPC '+fmt(sellP(IT[e.id]))+' z',STL_T.map((t,k)=>`<button data-a="stladd" data-v="${i},${k}">${t.n}<br>${fmt(Math.round(v*t.m*(line(P.job).includes('merch')?1.1:1)))}</button>`).join(''))}).join(''):'<p class="empty">ไม่มีของในกระเป๋า</p>'}
 return['แผงขายของของฉัน',h]};
{const _a=act;act=function(a,v){
 if(a==='ptyh'){const r=ROSTER[+v],w=ptWage();P.party=P.party||[];if(!r||P.party.length>=PT_MAX||P.z<w||P.party.some(p=>p.n===r.n))return;P.z-=w;const pm={n:r.n,role:r.role,left:PT_DUR};P.party.push(pm);const b=ptMk(pm);RT.bots.push(b);fx(b.x,b.y,40,PROLE[r.role].c,.6);msg(r.n+': '+r.say[0],'#bfe8c0');ban('จ้าง '+r.n+' เข้าทีม!');save();refresh();return}
 if(a==='ptyx'){const pm=(P.party||[])[+v],w=ptWage();if(!pm||P.z<w)return;P.z-=w;pm.left+=PT_DUR;pm.warn=0;msg('ต่อสัญญา '+pm.n+' อีก 30 นาที','#bfe8c0');save();refresh();return}
 if(a==='ptyf'){const pm=(P.party||[])[+v];if(!pm)return;P.party.splice(+v,1);RT.bots=RT.bots.filter(b=>b.pm!==pm);msg(pm.n+' ออกจากทีมแล้ว','#aaa');save();refresh();return}
 if(a==='stladd'){const[i,k]=v.split(',').map(Number),e=P.inv[i];P.stall=P.stall||[];if(!e||P.stall.length>=stlMax())return;if(P.eq&&Object.values(P.eq).includes(e))return;P.inv.splice(i,1);RT.dirty=1;P.stall.push({e,t:k});if(!P.stT)P.stT=Date.now();msg('วางขาย '+(IT[e.id].t==='eq'?itemName(e):IT[e.id].n)+' ('+STL_T[k].n+')','#ffd36a');save();refresh();return}
 if(a==='stlrm'){const s=(P.stall||[])[+v];if(!s)return;P.stall.splice(+v,1);if(IT[s.e.id].t==='eq')P.inv.push(s.e);else addItem(s.e.id,s.e.q||1);RT.dirty=1;save();refresh();return}
 return _a(a,v)}}
NPC.push({n:'สมาคมทหารรับจ้าง',a:'party',x:170,y:730,c:'#3a4a6a',h:'#c8c8d8'},{n:'แผงขายของของฉัน',a:'stall',x:500,y:880,c:'#8a6a2a',h:'#3a2a1a'});
NJ.party='knight';NJ.stall='merch';

