// ===== PROCEDURAL ITEM ART: every generated/catalog/boss/secret/unique item gets its own icon built from its name =====
// shape family x variant x material (from the material word) x theme motifs (from prefix/suffix/series/legend words) x tier trim; signature checked so no two items look the same
const MATC={'สำริด':'#d4955a','เหล็ก':'#9ea7b1','เหล็กกล้า':'#d2d9e1','มิธริล':'#9fd6ff','อาดามันไทต์':'#5f8f7c','โอริคัลคุม':'#f2a24e','เทวะ':'#fff1c4'};
// keyword -> [accent colour, motif]; first matches in the name win (suffix/series first, then prefix)
const ICKW=[
 [/อัสนี|สายฟ้า/,'#ffe95a','bolt'],[/จันทราเลือด|ราหู/,'#e8303c','moon'],[/จันทร|จันทร์/,'#e8e0ff','moon'],[/ราตรี|กาฬ|นิล/,'#5a4aa8','stars'],[/สุริย|ทิวา|ตะวัน|รุ่งอรุณ/,'#ffb84a','sun'],
 [/นาค|มัจฉา|สมุทร|บาดาล|ทะเล|คลื่น/,'#3a8ad8','scales'],[/ครุฑ|ปักษ์|การเวก|ปีก|เหยี่ยว|ลมกรด/,'#e8c890','wings'],[/หิมพานต์|กินรี|ผีเสื้อ/,'#ff9ad8','flower'],
 [/ไฟ|เพลิง|อัคคี|บรรลัย/,'#ff6a2a','flame'],[/น้ำแข็ง|หิมะ|ลมเหนือ/,'#bfe8ff','frost'],[/วายุ|สายลม|พายุ/,'#9ae8c8','swirl'],[/ปฐพี|ศิลา|ภูผา|หุบเขา/,'#a88a62','rock'],
 [/เงา|ม่านหมอก|เมฆหมอก|ฝันร้าย/,'#4a3a6a','smoke'],[/ดาว/,'#ffe27a','star'],[/มังกร/,'#c8302a','scales'],[/ทศกัณฐ์|อสุร|ประตูนรก|ต้องสาป|โลกันตร์/,'#b02a4a','horns'],
 [/หนุมาน|เขี้ยว|หมาป่า/,'#e8e2d4','fang'],[/สิงห์|พยัคฆ์/,'#e8902a','stripes'],[/วิญญาณ|ลืมเลือน|นิรนาม/,'#9ae0f0','wisp'],[/ดวงตา|นกฮูก|ตาเหยี่ยว/,'#ffcf5a','eye'],
 [/เทพ|สวรรค์|ศักดิ์สิทธิ์|ปฐมกาล/,'#fff2a0','halo'],[/พฤกษา|ราก|ต้นไม้|ป่า|ชีวา|ฟื้นคืน|ใบไม้|ทุ่ง/,'#5aa84a','vine'],[/คชสาร|หมีภูผา|ทรหด/,'#8a6a4a','fur'],
 [/อัญมณี|น้ำค้าง|บ่อน้ำ|น้ำพุ|ธาร|ตลาดน้ำ/,'#6ad8ff','drop'],[/มงกุฎ|ราชา|ขุนพล|ล่าราชา|ผู้ล่าบอส/,'#ffd36a','crown'],[/นักบวช|ฤๅษี|สมาธิ/,'#d8b070','beads'],
 [/โจร|แวมไพร์|โลหิต/,'#a01a2a','blood'],[/พราน|พเนจร|นักเดินทาง|คาราวาน|หมู่บ้าน/,'#a87a4a','wrap'],[/ปราชญ์|นักปราชญ์|ปัญญา|อาคม|มนตรา|มหาเวท/,'#8a6aff','runes'],
 [/พ่อค้า|ทองคำ|สมบัติ|โชค|เหมือง/,'#ffd36a','coins'],[/สะพานรุ้ง/,'#ff7ad8','rainbow'],[/กระจก/,'#dff4ff','mirror'],[/นาฬิกา|ทราย/,'#e8c878','hourglass'],
 [/ร่วง|เก็บเกี่ยว/,'#e8902a','leaf'],[/บึงพราย|พราย/,'#7ad8a0','wisp'],[/อนันต|สุญญ|ไตรภพ/,'#c08aff','halo'],[/มัจจุราช|สังหาร/,'#e8e0c8','skull'],
 [/สงคราม|กระหายศึก/,'#c83a2a','notch'],[/ใบมีด|คมกริบ/,'#e8eef4','serrate'],[/ป้อม|ปราการ|ผู้พิทักษ์|ทหาร|องครักษ์|วิหาร/,'#4a7ad8','emblem'],
 [/ผนึก|ต้านมนตร์/,'#f0e2b0','talisman'],[/เป้าหมาย|แม่นยำ/,'#e8303c','target'],[/ทรงพลัง/,'#d83a2a','stripes'],[/ว่องไว/,'#5ad0c0','wings'],[/นำโชค|จิ้งจอก/,'#ff9a3a','tail'],
 [/เหล็กไหล/,'#3a3a44','rock'],[/สนธยา/,'#a86ad8','moon'],[/ท่าเรือ/,'#4a7aa8','wrap'],[/ไกล|เก่า|ร้าง|เงียบ/,'#8a8478','rock'],[/ใส/,'#6ac8ff','drop']];
const ICMOT=['bolt','moon','stars','sun','scales','wings','flower','flame','frost','swirl','rock','smoke','star','horns','fang','stripes','wisp','eye','halo','vine','fur','drop','crown','beads','blood','wrap','runes','coins','rainbow','mirror','hourglass','leaf','skull','notch','serrate','emblem','talisman','target','tail'];
const ICGEM=['#e8303c','#3a8cf0','#3ac05a','#b07aff','#ffcf3a','#3ad8d8','#ff7ab8','#ffffff'];
const ICSIG=new Set();
function icHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function icThemes(n){const out=[];for(const[re,c,m]of ICKW){if(re.test(n)&&!out.some(o=>o[1]===m)){out.push([c,m]);if(out.length>=2)break}}return out}
const ICVN={sword:6,dagger:5,spear:5,axe:4,mace:4,staff:6,bow:4,katar:3,a:5,h:7,sh:5,g:4,f:4,r:5};
function icAssign(d){if(!d||d.ic||d.t!=='eq')return;const typ=d.s==='w'?(d.wt||'sword'):d.s,nv=ICVN[typ]||3,rnd=seeded(icHash(d.id+'|'+d.n)),th=icThemes(d.n||'');
 const mat=Object.keys(MATC).sort((a,b)=>b.length-a.length).find(k=>(d.n||'').includes(k))||GMAT(d.il||d.lv||1);
 let ic={typ,v:Math.floor(rnd()*nv),g2:Math.floor(rnd()*5),p:Math.floor(rnd()*4),mat,t:d.gr||0,gem:Math.floor(rnd()*ICGEM.length),l:Math.floor(rnd()*3),
  m1:th[0]?th[0][1]:ICMOT[Math.floor(rnd()*ICMOT.length)],c1:th[0]?th[0][0]:null,m2:th[1]?th[1][1]:null,c2:th[1]?th[1][0]:null,bc:d.bs&&MB[d.bs]?MB[d.bs].col:null};
 let k=0,sig=()=>[ic.typ,ic.v,ic.g2,ic.p,ic.mat,ic.t,ic.gem,ic.l,ic.m1,ic.m2,ic.c1,ic.bc].join('|');
 while(ICSIG.has(sig())&&k<400){k++;if(k%4===1)ic.gem=(ic.gem+1)%ICGEM.length;else if(k%4===2)ic.g2=(ic.g2+1)%5;else if(k%4===3)ic.l=(ic.l+1)%3;else{ic.p=(ic.p+1)%4;if(!ic.m2)ic.m2=ICMOT[(ICMOT.indexOf(ic.m1)+k)%ICMOT.length]}}
 ICSIG.add(sig());d.ic=ic}
// screen-space helpers for diagonal weapons (local grip 0,0, tip toward -y)
const icDg=(x,y)=>[8+1.12*(x*.7071-y*.7071),56+1.12*(x*.7071+y*.7071)];
const icPoly=pts=>g=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()};
const icLine=(pts,w)=>g=>{g.lineWidth=w;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()};
const icCirc=(x,y,r)=>g=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const icRing=(x,y,r,w)=>g=>{g.lineWidth=w;g.beginPath();g.arc(x,y,r,0,7);g.stroke()};
// small motif decals at a screen point (x,y), scale k
function icMotif(A,m,x,y,k,c,ic){const P=(pts,mat,col)=>A(icPoly(pts.map(([a,b])=>[x+a*k,y+b*k])),mat,col),C=(a,b,r,mat,col)=>A(icCirc(x+a*k,y+b*k,r*k),mat,col),Ln=(pts,w,mat,col)=>A(icLine(pts.map(([a,b])=>[x+a*k,y+b*k]),w*k),mat,col);
 switch(m){
 case'bolt':P([[-2,-7],[3,-7],[0,-1],[4,-1],[-3,8],[-1,1],[-4,1]],'gem',c);break;
 case'moon':A(g=>{g.beginPath();g.arc(x,y,6*k,0,7);g.arc(x+3*k,y-2*k,5*k,0,7,true);g.fill('evenodd')},'gem',c);break;
 case'stars':for(const[a,b,r]of[[-4,-3,1.6],[3,-4,1.2],[0,3,1.8],[5,3,1]])C(a,b,r,'gem',c==='#5a4aa8'?'#d8d0ff':c);break;
 case'sun':C(0,0,3.6,'gem',c);for(let i=0;i<8;i++){const a=i*Math.PI/4;P([[Math.cos(a)*4.4-Math.sin(a)*1.2,Math.sin(a)*4.4+Math.cos(a)*1.2],[Math.cos(a)*7.5,Math.sin(a)*7.5],[Math.cos(a)*4.4+Math.sin(a)*1.2,Math.sin(a)*4.4-Math.cos(a)*1.2]],'gold',c)}break;
 case'scales':for(const[a,b]of[[-3,-3],[3,-3],[0,1],[-6,1],[6,1],[-3,5],[3,5]])A(g=>{g.beginPath();g.arc(x+a*k,y+b*k,2.6*k,Math.PI,0);g.lineTo(x+a*k,y+(b+2.6)*k);g.fill()},'metal',c);break;
 case'wings':for(const s of[-1,1])P([[0,0],[s*4,-5],[s*9,-6],[s*8,-2],[s*10,0],[s*7,1],[s*8,4],[s*3,3]],'cloth',c);break;
 case'flower':for(let i=0;i<5;i++){const a=i*Math.PI*2/5;C(Math.cos(a)*3.2,Math.sin(a)*3.2,2.4,'cloth',c)}C(0,0,1.8,'gem','#ffe27a');break;
 case'flame':P([[-4,4],[-5,-1],[-2,-3],[-2,-7],[1,-4],[3,-9],[5,-2],[4,4]],'gem',c);P([[-2,4],[-2,0],[0,-2],[1,-5],[3,0],[2,4]],'gem','#ffe27a');break;
 case'frost':for(let i=0;i<3;i++){const a=i*Math.PI/3;Ln([[Math.cos(a)*-6,Math.sin(a)*-6],[Math.cos(a)*6,Math.sin(a)*6]],1.8,'glass',c)}C(0,0,1.6,'glass','#ffffff');break;
 case'swirl':A(g=>{g.lineWidth=2*k;g.beginPath();for(let t=0;t<11;t+=.3){const r=1+t*.6;g.lineTo(x+Math.cos(t)*r*k,y+Math.sin(t)*r*k)}g.stroke()},'gem',c);break;
 case'rock':P([[-6,3],[-4,-3],[0,-5],[5,-2],[6,3],[1,5]],'bone',c);P([[-2,-2],[1,-4],[3,-1],[0,0]],'bone',shade(c,.25));break;
 case'smoke':for(const[a,b,r]of[[-3,1,3.4],[2,-1,3.8],[4,3,2.6],[-1,-4,2.4]])C(a,b,r,'cloth',c);break;
 case'star':P([[0,-7],[2,-2],[7,-2],[3,1],[5,6],[0,3],[-5,6],[-3,1],[-7,-2],[-2,-2]],'gem',c);break;
 case'horns':for(const s of[-1,1])P([[s*2,2],[s*4,-2],[s*7,-8],[s*6,-1],[s*5,3]],'bone',c);break;
 case'fang':for(const s of[-1,1])P([[s*1,-5],[s*5,-5],[s*3,6]],'bone','#f0e8d0');break;
 case'stripes':for(const a of[-4,0,4])Ln([[a-2,-5],[a+2,5]],1.6,'cloth',shade(c,-.45));break;
 case'wisp':P([[0,-8],[3,-3],[4,2],[0,6],[-4,2],[-3,-3]],'glass',c);C(0,1,1.8,'glass','#ffffff');break;
 case'eye':A(g=>{g.beginPath();g.ellipse(x,y,7*k,4*k,0,0,7);g.fill()},'cloth','#f4ecd8');C(0,0,3,'gem',c);C(0,0,1.3,'gem','#140e0a');break;
 case'halo':A(icRing(x,y-1*k,6*k,1.8*k),'gold',c);for(const[a,b]of[[0,-9],[-8,3],[8,3]])C(a,b,1.2,'gem','#ffffff');break;
 case'vine':A(g=>{g.lineWidth=1.6*k;g.beginPath();for(let t=-8;t<=8;t+=1)g.lineTo(x+Math.sin(t*.6)*3*k,y+t*k);g.stroke()},'wood','#3a6a2a');for(const[a,b,s]of[[-3,-5,1],[3,0,-1],[-3,5,1]])P([[a,b],[a+s*4,b-2],[a+s*5,b+1]],'leaf'in ICM?'leaf':'cloth',c);break;
 case'fur':for(let i=-3;i<=3;i++)P([[i*2.2-1.4,-2],[i*2.2+1.4,-2],[i*2.2+.4,3+(i&1)*2]],'cloth',c);break;
 case'drop':P([[0,-7],[4,0],[3,4],[0,6],[-3,4],[-4,0]],'gem',c);C(-1,1,1.2,'glass','#ffffff');break;
 case'crown':P([[-7,4],[-7,-3],[-3,1],[0,-6],[3,1],[7,-3],[7,4]],'gold','#e8b848');C(0,1,1.6,'gem',c==='#ffd36a'?'#e8303c':c);break;
 case'beads':for(let i=0;i<7;i++){const a=i/7*Math.PI*2;C(Math.cos(a)*5,Math.sin(a)*5,1.6,'wood',i%3?c:'#e8303c')}break;
 case'blood':for(const[a,l]of[[-3,6],[0,9],[3,5]])P([[a-1.4,-4],[a+1.4,-4],[a+1.2,l-2],[a,l],[a-1.2,l-2]],'gem','#b01a28');break;
 case'wrap':for(const b of[-4,0,4])P([[-6,b-1.2],[6,b+.6],[6,b+2.2],[-6,b+.4]],'cloth',c);break;
 case'runes':for(const[a,b]of[[-5,-3],[0,0],[5,3]])Ln([[a-1.5,b-2.5],[a+1.5,b-.5],[a-1.5,b+1],[a+1.5,b+2.5]],1.2,'gem',c);break;
 case'coins':for(const[a,b]of[[-3,2],[3,2],[0,-2]]){C(a,b,3,'gold','#e8b848');C(a,b,1.2,'gold','#c8922a')}break;
 case'rainbow':['#e8303c','#ffcf3a','#3ac05a','#3a8cf0'].forEach((cc,i)=>A(g=>{g.lineWidth=1.6*k;g.beginPath();g.arc(x,y+3*k,(7-i*1.6)*k,Math.PI,0);g.stroke()},'gem',cc));break;
 case'mirror':A(icCirc(x,y,6*k),'gold','#e8b848');A(icCirc(x,y,4.6*k),'glass',c);break;
 case'hourglass':P([[-4,-6],[4,-6],[0,0],[4,6],[-4,6],[0,0]],'glass',c);Ln([[-5,-6.5],[5,-6.5]],1.4,'wood','#6a4428');Ln([[-5,6.5],[5,6.5]],1.4,'wood','#6a4428');break;
 case'leaf':P([[0,-7],[4,-2],[3,4],[0,7],[-3,4],[-4,-2]],'cloth',c);Ln([[0,-6],[0,6]],.9,'wood',shade(c,-.4));break;
 case'skull':C(0,-1,5,'bone','#ece4cc');P([[-3,3],[3,3],[2,6],[-2,6]],'bone','#ece4cc');C(-2,-1,1.4,'cloth','#1a1410');C(2,-1,1.4,'cloth','#1a1410');break;
 case'notch':for(const a of[-4,0,4])P([[a-1.6,-3],[a+1.6,-3],[a,3]],'cloth','#2a1a14');break;
 case'serrate':for(const a of[-6,-2,2,6])P([[a-2,0],[a+2,0],[a,-3]],'metal',c);break;
 case'emblem':P([[0,-7],[6,-4],[5,3],[0,7],[-5,3],[-6,-4]],'gold','#e8b848');P([[0,-5],[4,-3],[3,2],[0,5],[-3,2],[-4,-3]],'cloth',c);break;
 case'talisman':P([[-3,-6],[3,-6],[3,7],[-3,7]],'cloth','#f0e2b0');Ln([[-1.5,-4],[1.5,-1],[-1.5,2],[1.5,5]],1,'cloth','#c8202a');break;
 case'target':A(icRing(x,y,5.4*k,1.6*k),'cloth','#f4ecd8');A(icRing(x,y,3*k,1.6*k),'cloth',c);C(0,0,1.2,'gem',c);break;
 case'tail':P([[-6,4],[-2,-2],[3,-6],[6,-4],[3,0],[0,5]],'cloth',c);P([[3,-6],[6,-4],[5,-2],[2,-3]],'cloth','#fff4e0');break;
 default:C(0,0,3,'gem',c)}}
// shape builders: return motif anchor points in screen space
function icShape(A,ic,col){const v=ic.v,t=ic.t,blade=col.blade,trim=col.trim,gem=col.gem,wood=col.wood,acc=col.acc,dg=icDg,L=ic.l;
 const D=(pts,mat,c)=>A(icDP(pts),mat,c),DR=(x,y,w,h,mat,c)=>A(icDR(x,y,w,h),mat,c),DC=(x,y,r,mat,c)=>A(icDC(x,y,r),mat,c);
 const hilt=(len)=>{DR(-2.5,2,5,13,'leather',col.grip);for(let i=0;i<3;i++)DR(-3,4+i*4,6,1.2,'cloth',shade(col.grip,.25));
  const pv=ic.p;if(pv===0)DC(0,18,3.6,'gold',trim);else if(pv===1){DC(0,18,4,'gold',trim);DC(0,18,2,'gem',gem)}else if(pv===2)D([[-3,15],[3,15],[0,23]],'gold',trim);else{A(icDiag(icRing(0,19,3.4,1.8)),'gold',trim)}};
 const guard=(w)=>{const g=ic.g2;if(g===0)D([[-w,-3],[w,-3],[w,2],[-w,2]],'gold',trim);else if(g===1)D([[-w-3,-9],[-w+2,-3],[w-2,-3],[w+3,-9],[w,2],[-w,2]],'gold',trim);else if(g===2)D([[-w-2,5],[-w+3,-3],[w-3,-3],[w+2,5],[w-3,1],[-w+3,1]],'gold',trim);else if(g===3){DC(0,-.5,6,'gold',trim);DC(0,-.5,3,'gem',gem)}else{D([[-w,-2],[w,-2],[w,1.5],[-w,1.5]],'gold',trim);D([[-w-5,0],[-w,-3],[-w,3]],'gold',trim);D([[w+5,0],[w,-3],[w,3]],'gold',trim)}};
 const typ=ic.typ;
 if(typ==='sword'||typ==='dagger'){const dag=typ==='dagger',len=(dag?36:52)+L*5+(t>=3?4:0),w=(dag?5:5.5)+(v===1?2.5:0)-(v===4?1.5:0);hilt();let pts;
  if(v===0)pts=[[-w,-2],[w,-2],[w,-len+12],[0,-len],[-w,-len+12]];
  else if(v===1)pts=[[-w,-2],[w,-2],[w+1,-len+18],[w-2,-len+4],[0,-len],[-w+2,-len+4],[-w-1,-len+18]];
  else if(v===2)pts=[[-w+1,-2],[w-1,-2],[w+3,-len*.58],[0,-len],[-w-3,-len*.58]];
  else if(v===3){pts=[[-w,-2],[w,-2],[w+6,-len*.5],[w+3,-len+8],[-1,-len],[-w+4,-len*.55]]}
  else if(v===4){pts=[[-w,-2],[w,-2],[w+2,-len*.6],[w-1,-len+3],[-2,-len],[-w+1,-len*.6]]}
  else{pts=[];for(let y=-2;y>=-len+10;y-=4)pts.push([w+Math.sin(y*.45)*2,y]);pts.push([0,-len]);for(let y=-len+10;y<=-2;y+=4)pts.push([-w-Math.sin(y*.45)*2,y])}
  D(pts,'metal',blade);if(v!==4)DR(-1,-len+14,2,len-18,'metal',shade(blade,-.32));guard(dag?9:12+ (t>=2?2:0));
  if(t>=2)DC(0,-1,2.4,'gem',gem);return{a:dg(0,-len*.55),b:dg(0,-len*.25),k:dag?.7:.8}}
 if(typ==='katar'){D([[-9,10],[-6,10],[-6,-6],[-9,-6]],'gold',trim);D([[9,10],[6,10],[6,-6],[9,-6]],'gold',trim);DR(-6,2,12,4,'leather',col.grip);
  if(v===0)D([[-7,-6],[7,-6],[0,-50-L*4]],'metal',blade);else if(v===1){D([[-8,-6],[-1,-6],[-5,-42-L*3]],'metal',blade);D([[1,-6],[8,-6],[5,-42-L*3]],'metal',blade)}else{D([[-7,-6],[7,-6],[2,-46],[6,-52],[-2,-52-L*3]],'metal',blade)}
  DR(-1,-40,2,32,'metal',shade(blade,-.3));if(t>=2)DC(0,-8,2.5,'gem',gem);return{a:dg(0,-28),b:dg(0,0),k:.75}}
 if(typ==='spear'){DR(-2.4,-40,4.8,60,'wood',wood,1);DR(-3,16,6,4,'gold',trim);const h=-40;
  if(v===0)D([[-7,h],[7,h],[3,h-12],[0,h-26-L*3],[-3,h-12]],'metal',blade);
  else if(v===1){D([[-2,h],[2,h],[2,h-18],[0,h-26],[-2,h-18]],'metal',blade);D([[-10,h],[-8,h-14],[-6,h-6]],'metal',blade);D([[10,h],[8,h-14],[6,h-6]],'metal',blade);DR(-10,h,20,3,'metal',blade)}
  else if(v===2){D([[-3,h],[3,h],[2,h-14],[0,h-24],[-2,h-14]],'metal',blade);D([[3,h-2],[16,h-8],[18,h+4],[3,h+4]],'metal',blade);D([[-3,h-2],[-9,h-4],[-3,h+2]],'metal',blade)}
  else if(v===3){D([[-6,h],[6,h],[3,h-12],[0,h-24],[-3,h-12]],'metal',blade);D([[-6,h+2],[-12,h-2],[-6,h-3]],'metal',blade);D([[6,h+2],[12,h-2],[6,h-3]],'metal',blade)}
  else{D([[-3,h+2],[4,h+2],[10,h-14],[6,h-28-L*2],[0,h-12]],'metal',blade)}
  DR(-4.5,h-1,9,4,'gold',trim);if(t>=1)D([[-4,h+3],[4,h+3],[6,h+14],[-6,h+14]],'cloth',acc);if(t>=2)DC(0,h+1,2.2,'gem',gem);return{a:dg(0,h-10),b:dg(0,h+12),k:.7}}
 if(typ==='axe'){DR(-2.5,-50,5,66,'wood',wood,1);DR(-3,14,6,4,'gold',trim);const h=-44;
  if(v===0)D([[2,h-10],[20,h-18],[26,h-2],[20,h+14],[2,h+6]],'metal',blade);
  else if(v===1){D([[2,h-8],[18,h-16],[23,h],[18,h+16],[2,h+8]],'metal',blade);D([[-2,h-8],[-18,h-16],[-23,h],[-18,h+16],[-2,h+8]],'metal',blade)}
  else if(v===2)D([[2,h-10],[16,h-14],[22,h],[18,h+22],[10,h+12],[2,h+4]],'metal',blade);
  else{A(icDiag(g=>{g.beginPath();g.moveTo(2,h-12);g.quadraticCurveTo(34,h,2,h+12);g.quadraticCurveTo(14,h,2,h-12);g.fill()}),'metal',blade)}
  DR(-3.5,h-12,7,6,'gold',trim);if(t>=2)DC(0,h-2,2.6,'gem',gem);return{a:dg(14,h),b:dg(0,h+20),k:.75}}
 if(typ==='mace'){DR(-2.5,-34,5,52,'wood',wood,1);DR(-3,14,6,4,'gold',trim);const h=-44;
  if(v===0){for(let i=0;i<6;i++){const a=i*Math.PI/3;D([[Math.cos(a)*4,h+Math.sin(a)*4],[Math.cos(a+.25)*13,h+Math.sin(a+.25)*13],[Math.cos(a+.5)*4,h+Math.sin(a+.5)*4]],'metal',blade)}DC(0,h,8,'metal',blade)}
  else if(v===1){DC(0,h,10,'metal',blade);for(let i=0;i<8;i++){const a=i*Math.PI/4;D([[Math.cos(a-.25)*9,h+Math.sin(a-.25)*9],[Math.cos(a)*16,h+Math.sin(a)*16],[Math.cos(a+.25)*9,h+Math.sin(a+.25)*9]],'metal',shade(blade,-.1))}}
  else if(v===2){D([[-14,h-6],[14,h-6],[14,h+8],[-14,h+8]],'metal',blade);D([[14,h-2],[22,h+1],[14,h+4]],'metal',blade);D([[-14,h-4],[-18,h+1],[-14,h+6]],'metal',blade)}
  else{DC(0,h,9,'gold',trim);DC(0,h,6,'gem',gem);for(let i=0;i<4;i++){const a=i*Math.PI/2+.78;D([[Math.cos(a-.3)*8,h+Math.sin(a-.3)*8],[Math.cos(a)*15,h+Math.sin(a)*15],[Math.cos(a+.3)*8,h+Math.sin(a+.3)*8]],'gold',trim)}}
  DR(-4,-36,8,4,'gold',trim);if(t>=2&&v!==3)DC(0,h,3,'gem',gem);return{a:dg(0,h),b:dg(0,-20),k:.75}}
 if(typ==='staff'){DR(-2.4,-46,4.8,64,'wood',wood,1);DR(-3.4,14,6.8,4,'gold',trim);DR(-3.4,-20,6.8,3,'gold',trim);const h=-54;
  if(v===0){D([[-9,h+8],[-8,h-4],[-4,h+2],[0,h-8],[4,h+2],[8,h-4],[9,h+8]],'gold',trim);DC(0,h-1,6.5,'gem',gem)}
  else if(v===1){A(icDiag(g=>{g.beginPath();g.arc(0,h,11,0,7);g.arc(4,h-3,9,0,7,true);g.fill('evenodd')}),'gold',trim);DC(-2,h+1,4.5,'gem',gem)}
  else if(v===2){D([[-3,h+8],[-6,h-4],[-2,h-14],[1,h-4]],'gem',gem);D([[1,h+8],[4,h-8],[8,h-2],[5,h+8]],'gem',shade(gem,.2));D([[-1,h+8],[0,h-18-L*2],[3,h+8]],'gem',shade(gem,.35))}
  else if(v===3){A(icDiag(icRing(0,h-2,8,2.6)),'gold',trim);DC(0,h-2,4.4,'gem',gem);DC(0,h+9,2.2,'gold',trim)}
  else if(v===4){A(icDiag(g=>{g.lineWidth=3;g.beginPath();g.moveTo(0,h+10);g.bezierCurveTo(-10,h,8,h-6,-2,h-16);g.stroke()}),'wood',wood);DC(1,h-4,5,'gem',gem);D([[4,h+4],[11,h+1],[8,h+7]],'cloth','#5aa84a');D([[-4,h-8],[-11,h-10],[-8,h-4]],'cloth','#5aa84a')}
  else{DC(0,h-1,7,'bone','#ece4cc');DC(-2.5,h-2,1.6,'cloth','#1a1410');DC(2.5,h-2,1.6,'cloth','#1a1410');D([[-3,h+5],[3,h+5],[2,h+9],[-2,h+9]],'bone','#ece4cc');DC(0,h-1,1,'gem',gem)}
  return{a:dg(0,h-2),b:dg(0,-22),k:.7,glow:gem}}
 if(typ==='bow'){const c=wood,bw=v===2?7:6;
  if(v===0)A(icDiag(g=>{g.lineWidth=bw;g.beginPath();g.moveTo(2,14);g.quadraticCurveTo(-24,-26,2,-64);g.stroke()}),'wood',c);
  else if(v===1)A(icDiag(g=>{g.lineWidth=bw;g.beginPath();g.moveTo(6,14);g.bezierCurveTo(-4,4,-22,-6,-14,-24);g.bezierCurveTo(-22,-42,-4,-56,6,-64);g.stroke()}),'wood',c);
  else if(v===2){A(icDiag(g=>{g.lineWidth=bw;g.beginPath();g.moveTo(2,14);g.quadraticCurveTo(-26,-26,2,-64);g.stroke()}),'metal',blade);D([[2,14],[8,18],[4,10]],'gold',trim);D([[2,-64],[8,-68],[4,-60]],'gold',trim)}
  else{A(icDiag(g=>{g.lineWidth=bw;g.beginPath();g.moveTo(4,14);g.quadraticCurveTo(-20,-6,-12,-25);g.quadraticCurveTo(-20,-44,4,-64);g.stroke()}),'bone','#e2d2a8')}
  A(icDiag(icLine([[3,13],[3,-63]],1.6)),'cloth','#eae2d0');DR(-14,-31,9,12,'leather',col.grip);if(t>=1){DC(2,14,3,'gold',trim);DC(2,-64,3,'gold',trim)}if(t>=2)DC(-10,-25,2.6,'gem',gem);
  return{a:dg(-12,-38),b:dg(-12,-12),k:.7}}
 // armour pieces (screen space 64x64)
 const P2=(pts,mat,c)=>A(icPoly(pts),mat,c),C2=(x,y,r,mat,c)=>A(icCirc(x,y,r),mat,c),R2=(x,y,w,h,mat,c)=>A(icR(x,y,w,h),mat,c);
 if(typ==='a'){const metal=v<2||v===4,body=metal?blade:v===2?acc:'#8a5a34',mat=metal?'metal':v===2?'cloth':'leather';
  if(v===2){P2([[20,8],[44,8],[50,20],[54,58],[10,58],[14,20]],'cloth',body);P2([[26,8],[38,8],[32,22]],'cloth','#2a2228');R2(14,30,36,5,'cloth',trim);P2([[29,35],[35,35],[37,58],[27,58]],'cloth',shade(body,-.25))}
  else{P2([[18,10],[26,6],[38,6],[46,10],[52,22],[48,28],[48,56],[16,56],[16,28],[12,22]],mat,body);P2([[26,6],[38,6],[35,13],[29,13]],'cloth','#2a2228');
   if(v===0){P2([[4,20],[16,10],[22,24],[12,32]],'metal',shade(body,.12));P2([[60,20],[48,10],[42,24],[52,32]],'metal',shade(body,.12));R2(31,14,2,36,'metal',shade(body,-.3));R2(18,36,28,4,'gold',trim)}
   else if(v===1){for(let y=16;y<54;y+=5)for(let x=19+((y/5)&1)*2;x<46;x+=5)C2(x,y,1.5,'metal',shade(body,-.18));R2(16,44,32,4,'leather','#4a2a18')}
   else if(v===3){for(let y=22;y<50;y+=6)R2(20,y,24,2,'leather',shade(body,-.3));for(let y=18;y<44;y+=6){C2(28,y,1.2,'metal','#c8d0d8');C2(36,y,1.2,'metal','#c8d0d8')}R2(16,48,32,4,'leather','#3a2214')}
   else{for(let y=14;y<52;y+=5)for(let x=18+((y/5)&1)*3;x<47;x+=6)A(g=>{g.beginPath();g.arc(x,y,3,0,Math.PI);g.fill()},'metal',shade(body,-.12));R2(16,48,32,4,'gold',trim)}}
  if(t>=2)C2(32,24,3.4,'gem',gem);return{a:[32,31],b:[32,47],k:1.3}}
 if(typ==='h'){const body=blade;
  if(v===0){P2([[12,56],[10,30],[18,16],[32,12],[46,16],[54,30],[52,56],[40,56],[40,40],[24,40],[24,56]],'metal',body);R2(20,30,24,4,'cloth','#141018');R2(31,34,2,8,'cloth','#141018');R2(31,13,2,16,'gold',trim);return{a:[32,22],b:[32,48],k:.9}}
  if(v===1){P2([[10,48],[12,26],[22,16],[42,16],[52,26],[54,48]],'metal',body);for(const s of[-1,1])P2([[32+s*18,24],[32+s*28,8],[32+s*24,26]],'bone','#ece4cc');R2(10,42,44,6,'gold',trim);return{a:[32,32],b:[32,45],k:.9}}
  if(v===2){P2([[8,54],[14,30],[24,14],[32,10],[40,14],[50,30],[56,54],[44,50],[32,44],[20,50]],'cloth',acc);P2([[22,52],[24,32],[32,26],[40,32],[42,52]],'cloth','#1a1418');return{a:[32,20],b:[32,48],k:.8}}
  if(v===3){P2([[6,46],[24,40],[30,8],[34,8],[40,40],[58,46],[32,52]],'cloth',acc);R2(20,38,24,5,'gold',trim);return{a:[32,28],b:[32,42],k:.85}}
  if(v===4){P2([[10,48],[10,24],[20,34],[32,14],[44,34],[54,24],[54,48]],'gold',trim);R2(10,42,44,6,'gold',shade(trim,-.2));C2(32,40,3.6,'gem',gem);return{a:[32,26],b:[32,44],k:.7}}
  if(v===5){P2([[8,46],[12,28],[22,18],[32,15],[42,18],[52,28],[56,46]],'leather',shade(acc,-.2));R2(8,40,48,6,'cloth',acc);P2([[52,40],[62,48],[56,52]],'cloth',acc);return{a:[32,28],b:[32,43],k:.85}}
  P2([[12,50],[12,28],[22,16],[42,16],[52,28],[52,50]],'metal',body);for(const s of[-1,1])P2([[32+s*20,30],[32+s*30,16],[32+s*28,28],[32+s*31,26],[32+s*24,36]],'cloth','#f4ecd8');R2(14,44,36,5,'gold',trim);return{a:[32,30],b:[32,46],k:.85}}
 if(typ==='sh'){const rim=blade,field=acc;
  if(v===0){P2([[32,4],[56,12],[54,36],[32,60],[10,36],[8,12]],'metal',rim);P2([[32,10],[50,16],[48,35],[32,52],[16,35],[14,16]],'cloth',field)}
  else if(v===1){C2(32,32,26,'metal',rim);C2(32,32,21,'wood',field==='#8a5a34'?wood:shade(field,-.1));for(let k=0;k<8;k++){const a=k/8*Math.PI*2;C2(32+Math.cos(a)*23.5,32+Math.sin(a)*23.5,1.5,'metal','#e8eef4')}}
  else if(v===2){R2(12,4,40,56,'metal',rim);R2(16,8,32,48,'cloth',field);R2(16,30,32,3,'metal',rim)}
  else if(v===3){P2([[8,6],[56,6],[56,30],[32,60],[8,30]],'metal',rim);P2([[13,11],[51,11],[51,29],[32,53],[13,29]],'cloth',field)}
  else{C2(32,32,22,'metal',rim);C2(32,32,17,'cloth',field);for(let k=0;k<6;k++){const a=k/6*Math.PI*2;P2([[32+Math.cos(a-.2)*21,32+Math.sin(a-.2)*21],[32+Math.cos(a)*30,32+Math.sin(a)*30],[32+Math.cos(a+.2)*21,32+Math.sin(a+.2)*21]],'metal',rim)}}
  return{a:[32,30],b:[32,30],k:1.25,shield:1}}
 if(typ==='g'){const c=acc;
  if(v===0)P2([[24,6],[40,6],[48,22],[56,58],[44,54],[32,60],[20,54],[8,58],[16,22]],'cloth',c);
  else if(v===1)P2([[24,6],[40,6],[50,22],[58,56],[50,50],[46,58],[38,52],[32,60],[26,52],[18,58],[14,50],[6,56],[14,22]],'cloth',c);
  else if(v===2){P2([[22,8],[42,8],[50,24],[54,58],[10,58],[14,24]],'cloth',c);for(let i=0;i<7;i++)C2(16+i*5.3,12+Math.abs(3-i)*1.2,4,'cloth','#e8dcc8')}
  else{P2([[24,6],[40,6],[48,22],[56,58],[32,54],[8,58],[16,22]],'cloth',c);for(let i=0;i<5;i++)P2([[12+i*9,40],[16+i*9,40],[14+i*9,60]],'cloth','#f4ecd8')}
  P2([[24,6],[40,6],[36,14],[28,14]],'cloth',shade(c,-.35));C2(32,10,4,'gold',trim);if(t>=1)C2(32,10,2,'gem',gem);return{a:[32,32],b:[32,48],k:1.25}}
 if(typ==='f'){const c=v===1?blade:'#7a4a2a';
  if(v===3){P2([[18,8],[34,8],[34,40],[52,42],[56,54],[14,54]],'leather',c);for(const s of[0,1])P2([[10+s*4,16+s*8],[2+s*4,10+s*8],[14+s*4,22+s*8]],'cloth','#f4ecd8')}
  else{P2([[14,6],[34,6],[34,36],[54,40],[58,54],[14,54]],v===1?'metal':'leather',c);P2([[11,4],[37,4],[37,13],[11,13]],v===1?'metal':'leather',shade(c,.2))}
  if(v===1)for(let y=18;y<36;y+=6)R2(14,y,20,2,'metal',shade(c,-.3));if(v===2){for(const y of[17,23,29])A(icLine([[18,y],[30,y+2]],1.2),'cloth','#e8e2d4')}
  P2([[38,40],[54,40],[58,54],[38,54]],'metal',blade);R2(12,50,46,5,'leather','#2a1a10');R2(13,24,22,4,'leather','#3a2214');R2(21,23,6,6,'gold',trim);return{a:[24,34],b:[46,47],k:1}}
 if(typ==='r'){const band=t>=2||ic.bc?trim:blade;
  if(v===0){A(icRing(32,38,15,7),'gold',band);C2(32,18,6.5,'gem',gem)}
  else if(v===1){A(icRing(32,38,15,7),'gold',band);C2(32,18,5,'gem',gem);C2(22,22,3,'gem',ICGEM[(ic.gem+2)%8]);C2(42,22,3,'gem',ICGEM[(ic.gem+5)%8])}
  else if(v===2){A(icRing(32,40,14,6),'gold',band);R2(22,14,20,14,'gold',shade(band,-.1));R2(25,17,14,8,'gem',gem)}
  else if(v===3){A(icRing(32,38,15,4),'gold',band);A(icRing(32,38,11,3),'metal',blade);C2(32,20,5,'gem',gem)}
  else{A(icRing(32,38,15,7),'metal',blade);P2([[24,24],[28,12],[32,22],[36,12],[40,24]],'gold',band);C2(32,20,4.5,'gem',gem)}
  return{a:[32,38],b:[32,18],k:.55,ring:1}}
 return{a:[32,32],b:[32,32],k:1}}
const PIC={};
function pIcon(id){if(PIC[id]!==undefined)return PIC[id];const d=IT[id];if(!d||d.t!=='eq'||!d.gen)return null;try{icAssign(d);const ic=d.ic,L=[],A=(f,m,c,ax)=>L.push({d:f,m,c,ax});
  const metal=MATC[ic.mat]||'#c2cad2',bc=ic.bc,t=ic.t,acc=bc||ic.c1||ICGEM[ic.gem],gem=bc?shade(bc,.15):ICGEM[ic.gem];
  const col={blade:bc&&t>=4?shade(bc,.1):metal,trim:t>=2||bc?'#e8b848':shade(metal,-.15),gem,wood:['#7a5232','#5a3a22','#8a6a44'][ic.l],grip:['#5a3622','#3a2a44','#2a3a4a','#6a2a22'][ic.p],acc:ic.c1&&ic.typ!=='sh'?ic.c1:acc};
  if(t>=5&&!bc)col.trim='#ffd860';
  const an=icShape(A,ic,col);
  // theme decals: first on the main anchor, second on the secondary anchor; armour pieces get them as surface art
  const k=an.k||1;if(ic.m1)icMotif(A,ic.m1,an.a[0],an.a[1],k*(an.shield?1.15:1),ic.c1||acc,ic);if(ic.m2&&(t>=1||ic.typ==='sh'))icMotif(A,ic.m2,an.b[0],an.b[1],k*.8,ic.c2||gem,ic);
  if(t>=3&&!an.ring){const[x,y]=an.a;A(icCirc(x+9*k,y-9*k,1.6),'gem','#ffffff')}
  const glow=t>=6?GRC[6]:t>=5?GRC[5]:t>=4?GRC[4]:bc?shade(bc,.2):(an.glow&&t>=2?an.glow:null);
  const out=icRender(L,glow);return PIC[id]=out}catch(e){console.error('pIcon',id,e);return PIC[id]=null}}
// every generated item gets art assigned when it comes into being
{const _ci=catUse;catUse=function(id){const r=_ci(id);if(r&&IT[r])icAssign(IT[r]);return r}}
{const _g=genItem;genItem=function(...a){const id=_g(...a);try{icAssign(IT[id])}catch(e){}return id}}
Object.values(CATD).forEach(icAssign);UNIQ.forEach(u=>icAssign(IT[u]));try{Object.values(P.gdef||{}).forEach(d=>{if(IT[d.id])icAssign(IT[d.id])})}catch(e){}
