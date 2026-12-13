// ===== ENDGAME 2 defs (must exist before save load): tower marks, Origin-core monsters, Origin set id stubs =====
const ORG_FAM=['sword','mage','archer','acol','thief','merch'],ORG_ARM=['a','h','g','f','r'];
function orgWts(fam){const ks=Object.keys(JOBS).filter(k=>{try{return !Object.getOwnPropertyDescriptor(JOBS[k],'p')?.get&&line(k).includes(fam)}catch(e){return false}});return[...new Set(ks.flatMap(k=>JOBS[k].w||[]))].filter(w=>w!=='none'&&w!=='fist')}
const ORG_IDS={};function orgIds(fam){return ORG_IDS[fam]||(ORG_IDS[fam]=orgWts(fam).map(w=>'og_'+fam+'_w_'+w).concat(ORG_ARM.map(s=>'og_'+fam+'_'+s)))}
(()=>{try{
it('twmark',{n:'ตราหอคอย',t:'etc',p:0,d:'ได้จากการไต่หอคอยไร้จุดจบ ใช้แลกชุดต้นกำเนิดที่กระดานล่า'});
// placeholder defs so saved Origin pieces are recognised on load; real stats are built in 64-endgame2
for(const f of ORG_FAM)for(const id of orgIds(f)){const s=id.split('_')[2];IT[id]={n:'ชุดต้นกำเนิด',t:'eq',s:s==='w'?'w':s,wt:s==='w'?id.split('_')[3]:undefined,lv:120,gen:1,u:1,org:1,fam:f,gr:5,il:140,b:{},sl:1,x:1,p:1}}
const C=(id,n,lv,spr,el,o)=>{mb(id,n,lv,'humn','#888888',Object.assign({spr,el,nx:1,org:1,ms:o.boss?1.9:o.n2?1.35:1,sz:o.boss?3.3:o.n2?1.8:1.55,h:o.boss?160:84,aggro:1,spd:75,hpM:1.8,atkM:1.6,defM:1.5},o));const d=MB[id];it('c_'+id,{n:'การ์ด'+n,t:'card',s:d.card[0],b:d.card[1],p:o.boss?60000:12000})};
const dr=(...x)=>[['duskshard',45],['duskcore',3],['ore2',6],['wpot',5],...x];
C('o_knight','อัศวินผลึกแตก',151,'h_eknight','neu',{defM:2.2,hpM:2.2,drops:dr(['twmark',8]),card:['a',{def:10,vit:5,hpPct:4}]});
C('o_mage','จอมเวทผลึกคลั่ง',152,'h_emage','ghost',{drops:dr(['twmark',8]),card:['w',{int:7,matkPct:9}]});
C('o_hunter','พรานแสงร่วง',153,'g_hunter','holy',{spd:85,drops:dr(['twmark',8]),card:['g',{dex:7,crit:4}]});
C('o_assn','เงาผลึกกลืนกิน',154,'h_eassn','shadow',{spd:120,atkM:1.9,drops:dr(['twmark',8]),card:['f',{agi:7,flee:12}]});
C('o_priest','นักบวชผลึกนิรันดร์',155,'g_priest','holy',{hpM:2,drops:dr(['twmark',8]),card:['h',{int:6,spPct:8}]});
C('o_guard','ยามผลึกต้นกำเนิด',156,'s_shadowguard','earth',{defM:2.8,hpM:2.6,drops:dr(['twmark',10]),card:['a',{mdef:10,hpPct:8}]});
C('o_echo','เสียงสะท้อนวีรชน',158,'h_oath','ghost',{n2:1,hpM:2.4,drops:dr(['duskcore',12],['twmark',40]),card:['r',{atkPct:9,matkPct:9}]});
C('o_origin','ผู้พิทักษ์ผลึกต้นกำเนิด',160,'s_sunmage','holy',{boss:1,hpM:56,atkM:3.1,spd:70,drops:[['duskcore',100],['twmark',100],['sc4',25],['ore2',100],['evost',20]],card:['w',{str:7,int:7,dex:7,atkPct:10,matkPct:10}]});
}catch(e){console.error('endgame defs',e)}})();
// ===== AWAKENING (ตื่นรู้) skills: 1 ultimate + 2 passives per 2nd class; listed only after awakening =====
const AWK={
 knight:['ดาบพิฆาตราชันย์',{t:'aoe',self:1,r:170,el:'holy',mul:l=>6+1.2*l,inf:['stun',30]},'ฟันวงกว้างด้วยดาบแสง ทำให้มึนงง',['กำแพงเหล็ก',l=>({red:2*l,hpPct:3*l}),'ลดดาเมจ +2% HP +3%/เลเวล'],['ผู้นำทัพ',l=>({atkPct:3*l,def:6*l}),'ATK +3% DEF +6/เลเวล']],
 wizard:['อุกกาบาตทลายฟ้า',{t:'aoe',mag:1,r:170,el:'fire',hits:l=>3,mul:l=>2.2+.4*l,rng:340,inf:['burn',40]},'เรียกอุกกาบาต 3 ลูกถล่มพื้นที่',['จิตเหนือธาตุ',l=>({matkPct:4*l}),'MATK +4%/เลเวล'],['สมาธิไร้ขอบ',l=>({spPct:6*l,spr:2*l}),'SP สูงสุดและฟื้น SP เพิ่ม']],
 hunter:['ศรล่าวิญญาณ',{t:'dmg',el:'wind',hits:l=>5,mul:l=>2+.4*l,rng:380,crit:1},'ยิงศรวิญญาณ 5 ดอก คริติคอลทุกดอก',['ตาเหยี่ยว',l=>({crit:2*l,hit:6*l}),'คริ +2 HIT +6/เลเวล'],['จ้าวป่า',l=>({atkPct:3*l,falc:3*l}),'ATK +3% และโอกาสเหยี่ยวจู่โจม']],
 priest:['ปาฏิหาริย์ศักดิ์สิทธิ์',{t:'aoe',mag:1,self:1,r:190,el:'holy',hits:l=>2,mul:l=>3+.6*l},'แสงศักดิ์สิทธิ์ระเบิดรอบตัว',['พรสวรรค์',l=>({hpPct:4*l,hpr:4*l}),'HP +4% และฟื้น HP เร็วขึ้น'],['ตรีเอกานุภาพ',l=>({matkPct:3*l,red:l}),'MATK +3% ลดดาเมจ +1%/เลเวล']],
 assassin:['สังหารเงาพันร่าง',{t:'dmg',el:'shadow',hits:l=>7,mul:l=>1.4+.25*l,crit:1},'แยกร่างแทง 7 ครั้ง คริติคอลทุกครั้ง',['จุดตาย',l=>({crit:3*l}),'คริ +3/เลเวล'],['พิษร้าย',l=>({pois:4*l,atkPct:2*l}),'โอกาสพิษและ ATK เพิ่ม']],
 smith:['ค้อนเทพหลอมโลก',{t:'aoe',self:1,r:160,el:'fire',mul:l=>5+1*l,inf:['stun',45]},'ทุบค้อนเพลิงลงพื้น มึนงงทั้งวง',['เหล็กกล้าตื่นรู้',l=>({atkPct:3*l,def:8*l}),'ATK +3% DEF +8/เลเวล'],['มือทองคำ',l=>({drop:4*l,hpPct:2*l}),'ดรอป +4% HP +2%/เลเวล']],
 duelist:['ระบำดาบพันคม',{t:'dmg',hits:l=>8,mul:l=>1.2+.2*l},'ฟันรัว 8 ครั้งต่อเนื่อง',['สองคมเหนือฟ้า',l=>({dbl:4*l,aspd:2*l}),'โอกาสตีสองครั้งและความเร็วตี'],['ใจไร้หวั่น',l=>({crit:2*l,flee:5*l}),'คริ +2 FLEE +5/เลเวล']],
 reaver:['กระหายเลือดนิรันดร์',{t:'buff',dur:l=>20,cd:60,bf:l=>({atkPct:30+5*l,ls:5+l,aspd:10})},'คลั่งเลือด 20 วิ ATK และดูดเลือดพุ่ง',['เลือดเดือด',l=>({ls:l,atkPct:2*l}),'ดูดเลือด +1% ATK +2%/เลเวล'],['ไม่ยอมตาย',l=>({hpPct:4*l,hpr:5*l}),'HP +4% ฟื้นเลือดเร็ว']],
 sage:['สี่ธาตุบรรจบ',{t:'aoe',mag:1,r:160,hits:l=>4,mul:l=>1.8+.35*l,rng:330},'ธาตุทั้งสี่ถล่มพร้อมกัน',['ปัญญาธาตุ',l=>({matkPct:3*l,int:2*l}),'MATK +3% INT +2/เลเวล'],['กระแสมานา',l=>({spr:3*l,spPct:5*l}),'ฟื้น SP และ SP สูงสุด']],
 warlock:['คำสาปวันสิ้นโลก',{t:'aoe',mag:1,r:170,el:'shadow',hits:l=>2,mul:l=>2.5+.5*l,rng:330,inf:['poison',60]},'คำสาปมืดกัดกินทั้งพื้นที่',['ใจอันมืดมิด',l=>({matkPct:4*l}),'MATK +4%/เลเวล'],['คำสาปผู้ยิ่งใหญ่',l=>({pois:3*l,boss:3*l}),'พิษและดาเมจบอสเพิ่ม']],
 ranger:['ฝนศรพิโรธ',{t:'aoe',r:180,hits:l=>5,mul:l=>1.1+.2*l,rng:360},'ศรตกเป็นห่าฝน 5 ระลอก',['มือแม่นป่า',l=>({atkPct:3*l,dex:2*l}),'ATK +3% DEX +2/เลเวล'],['ฝีเท้าป่า',l=>({spd:3*l,flee:6*l}),'เดินเร็วและหลบเพิ่ม']],
 bard:['บทเพลงแห่งชัยชนะ',{t:'buff',dur:l=>25,cd:60,bf:l=>({atkPct:20+4*l,matkPct:20+4*l,aspd:10+2*l})},'เพลงศึก 25 วิ ATK MATK และความเร็วตีพุ่ง',['จังหวะเร้าใจ',l=>({aspd:2*l,spr:2*l}),'ความเร็วตีและฟื้น SP'],['เสียงแห่งโชค',l=>({expb:3*l,luk:2*l}),'EXP +3% LUK +2/เลเวล']],
 monk:['หมัดพิฆาตอสูร',{t:'dmg',mul:l=>9+2*l,inf:['stun',50]},'หมัดเดียวรวมพลังทั้งหมด',['กายเหล็ก',l=>({atkPct:3*l,str:2*l}),'ATK +3% STR +2/เลเวล'],['ลมปราณ',l=>({aspd:2*l,hpPct:3*l}),'ความเร็วตีและ HP']],
 exorcist:['แสงชำระโลกา',{t:'aoe',mag:1,r:170,el:'holy',hits:l=>3,mul:l=>2+.4*l,rng:330},'แสงชำระล้าง 3 ระลอก',['ผู้ปราบมาร',l=>({boss:4*l}),'ดาเมจบอส +4%/เลเวล'],['ม่านศักดิ์สิทธิ์',l=>({matkPct:3*l,mdef:4*l}),'MATK +3% MDEF +4']],
 rogue:['ปล้นพันมือ',{t:'aoe',self:1,r:150,hits:l=>4,mul:l=>1.3+.25*l,steal:l=>10+3*l},'ฟันรอบตัว 4 ครั้งพร้อมขโมยของ',['มือไว',l=>({drop:4*l,luk:2*l}),'ดรอป +4% LUK +2'],['นักเลงเก๋า',l=>({atkPct:3*l,crit:l}),'ATK +3% คริ +1']],
 ninja:['คาถาเงาพันร่าง',{t:'dmg',el:'shadow',hits:l=>6,mul:l=>1.6+.3*l,rng:260},'ร่างเงา 6 ร่างจู่โจมพร้อมกัน',['ไร้เงา',l=>({flee:8*l,aspd:2*l}),'FLEE +8 ความเร็วตี +2%'],['เส้นทางนินจา',l=>({crit:2*l,atkPct:2*l}),'คริ +2 ATK +2%']],
 alch:['ปฏิกิริยาลูกโซ่',{t:'aoe',mag:1,r:160,el:'poison',hits:l=>3,mul:l=>2+.4*l,rng:320,inf:['poison',70]},'ขวดยาระเบิดต่อเนื่อง',['สูตรลับ',l=>({matkPct:3*l,atkPct:2*l}),'MATK +3% ATK +2%'],['ยาอายุวัฒนะแท้',l=>({hpr:5*l,spr:3*l}),'ฟื้น HP/SP เร็วขึ้นมาก']],
 merc:['สงครามทองคำ',{t:'aoe',self:1,r:170,mul:l=>5.5+1.1*l,zc:l=>2000*l},'ทุ่มเงินซื้อพลัง ฟันรอบตัวรุนแรง',['ทหารผ่านศึก',l=>({atkPct:3*l,hpPct:2*l}),'ATK +3% HP +2%'],['สัญญาเลือด',l=>({red:2*l,boss:2*l}),'ลดดาเมจและดาเมจบอส']]};
for(const j in AWK){const[n,o,d,p1,p2]=AWK[j];SK['aw_'+j]=Object.assign({n,j,awk:1,ult:1,m:5,sp:l=>60+8*l,cd:o.cd||18,d:'⚡ ตื่นรู้ · '+d},o);delete SK['aw_'+j].cd;SK['aw_'+j].cd=o.cd||18;
 SK['aw_'+j+'_p1']={n:p1[0],j,awk:1,m:5,t:'pas',b:p1[1],d:'⚡ ตื่นรู้ · '+p1[2]};SK['aw_'+j+'_p2']={n:p2[0],j,awk:1,m:5,t:'pas',b:p2[1],d:'⚡ ตื่นรู้ · '+p2[2]}}
// ===== 3 new secret jobs =====
const AW_ALLW=['dagger','sword','spear','staff','bow','mace','katar','axe'];
Object.assign(JOBS,{heir:{n:'ทายาทต้นกำเนิด',t:3,hp:17,sp:9,dl:620,w:AW_ALLW,c:'#3a8ad8'},climb:{n:'ผู้พิชิตยอดหอ',t:3,hp:18,sp:6,dl:560,w:AW_ALLW,c:'#c89a3a'},lhunt:{n:'นายพรานตำนาน',t:3,hp:14,sp:7,dl:600,w:AW_ALLW,c:'#5a7a3a'}});
for(const k of['heir','climb','lhunt'])Object.defineProperty(JOBS[k],'p',{get(){return(P&&P.jprev)||'novice'},enumerable:true});
Object.assign(JDESC,{heir:'อาชีพลับ · พลังผลึกต้นกำเนิด ทั้งตีทั้งเวท',climb:'อาชีพลับ · ยิ่งสู้นานยิ่งแรง ราชาแห่งหอคอย',lhunt:'อาชีพลับ · ประทับเป้า ล่าบอส ดรอปดี'});
Object.assign(PASV,{heir:['หัวใจต้นกำเนิด',{atkPct:8,matkPct:8,hpPct:8}],climb:['ใจไต่ฟ้า',{aspd:6,hpPct:8,red:4}],lhunt:['สัญชาตญาณนักล่า',{crit:6,drop:10,boss:6}]});
Object.assign(JOBSPR,{heir:'s_sunmage',climb:'h_oath',lhunt:'g_hunter'});
Object.assign(SK,{
 hr_spear:{n:'หอกผลึก',j:'heir',core:1,m:10,t:'dmg',el:'holy',hits:l=>3,mul:l=>.9+.16*l,rng:320,sp:l=>18+2*l,cd:.8,d:'สกิลหลัก · ยิงหอกผลึก 3 เล่ม'},
 hr_nova:{n:'ผลึกแตกกระจาย',j:'heir',m:10,t:'aoe',self:1,r:150,el:'holy',mul:l=>1.6+.3*l,sp:l=>30+2*l,cd:2,d:'ผลึกระเบิดรอบตัว'},
 hr_ward:{n:'โล่ผลึก',j:'heir',m:10,t:'buff',sp:l=>40,dur:l=>40,cd:1,bf:l=>({red:8+2*l,shield:.1+.02*l}),d:'โล่ซับดาเมจและลดดาเมจ'},
 hr_core:{n:'ผลึกในใจ',j:'heir',m:10,t:'pas',b:l=>({atkPct:2*l,matkPct:2*l}),d:'ATK/MATK +2%/เลเวล'},
 hr_judg:{n:'คำตัดสินต้นกำเนิด',j:'heir',m:10,t:'dmg',mag:1,el:'holy',mul:l=>5+.9*l,rng:340,sp:l=>45+3*l,cd:6,d:'ลำแสงผลึกโจมตีเป้าเดียวรุนแรง'},
 cl_rise:{n:'หมัดไต่ฟ้า',j:'climb',core:1,m:10,t:'dmg',hits:l=>2,mul:l=>1.2+.22*l,sp:l=>14+2*l,cd:.6,d:'สกิลหลัก · ต่อยสองจังหวะ ยิ่งไต่หอสูงยิ่งแรง'},
 cl_floor:{n:'แรงสั่นชั้นหอ',j:'climb',m:10,t:'aoe',self:1,r:160,el:'earth',mul:l=>1.8+.3*l,inf:['stun',25],sp:l=>30,cd:2.2,d:'กระทืบพื้นจนสั่น'},
 cl_will:{n:'ใจไม่ยอมแพ้',j:'climb',m:10,t:'buff',sp:l=>40,dur:l=>45,cd:1,bf:l=>({atkPct:10+2*l,aspd:5+l,red:5}),d:'ATK ความเร็วตี และลดดาเมจ'},
 cl_mast:{n:'ร่างหอคอย',j:'climb',m:10,t:'pas',b:l=>({hpPct:2*l,atkPct:2*l}),d:'HP และ ATK +2%/เลเวล'},
 cl_peak:{n:'ยอดสุดท้าย',j:'climb',m:10,t:'dmg',mul:l=>6+1.1*l,inf:['stun',40],sp:l=>50,cd:7,d:'หมัดสุดท้ายจากยอดหอคอย'},
 lh_mark:{n:'ศรประทับล่า',j:'lhunt',core:1,m:10,t:'dmg',crit:1,mul:l=>1.4+.25*l,rng:380,sp:l=>14+2*l,cd:.7,d:'สกิลหลัก · ยิงคริติคอล ยิ่งล่ามอนตัวนั้นมากยิ่งแรง'},
 lh_trap:{n:'กับดักตำนาน',j:'lhunt',m:10,t:'aoe',r:130,el:'earth',mul:l=>1.5+.25*l,rng:300,inf:['stun',45],sp:l=>28,cd:2.4,d:'วางกับดักมึนงงเป็นวง'},
 lh_pack:{n:'ฝูงล่า',j:'lhunt',m:10,t:'buff',sp:l=>40,dur:l=>60,cd:1,bf:l=>({atkPct:8+2*l,drop:10+2*l,crit:5}),d:'ATK ดรอป และคริเพิ่ม'},
 lh_inst:{n:'สัญชาตญาณพราน',j:'lhunt',m:10,t:'pas',b:l=>({crit:l,boss:2*l}),d:'คริและดาเมจบอส'},
 lh_kill:{n:'ศรปลิดชีพ',j:'lhunt',m:10,t:'dmg',crit:1,el:'wind',mul:l=>5.5+1*l,rng:400,sp:l=>48,cd:6,d:'ศรเดียวปลิดชีพเป้าหมาย'}});
SECRET.heir={c:()=>!!P.ogBoss,h:'ผู้พิทักษ์ผลึกยอมรับเฉพาะคนที่ล้มมันได้ด้วยมือตัวเอง'};
SECRET.climb={c:()=>(P.twBest||0)>=100,h:'ยอดหอคอยชั้นที่ร้อยมีเสียงหนึ่งรอเจ้าอยู่'};
SECRET.lhunt={c:()=>{let s=0;for(const k in P.kc||{})s+=(P.kc[k]>=1000?3:P.kc[k]>=500?2:P.kc[k]>=100?1:0);return s>=120},h:'สมุดล่าที่เต็มไปด้วยดาว จะชี้ทางให้นายพรานตัวจริง'};
// ===== Legendary weapons with real on-hit effects =====
const LGW=[['lg_storm','ดาบสายฟ้าพันสาย','sword','chain','ฟ้าผ่าต่อเนื่องไปยังศัตรูใกล้เคียงสูงสุด 4 ตัว'],['lg_blood','ดาบโลหิตราชัน','sword','feast','ฆ่าศัตรูแล้วฟื้น HP 8% และ SP 5%'],['lg_comet','คทาอุกกาบาตกาลกิณี','staff','meteor','อุกกาบาตตกใส่พื้นที่รอบเป้า'],['lg_thund','คทาราชาสายฟ้า','staff','chain','ฟ้าผ่าต่อเนื่องไปยังศัตรูใกล้เคียง'],['lg_twin','ธนูเงาแฝด','bow','clone','เงาแฝดยิงซ้ำอีกดอก'],['lg_star','ธนูดาวตก','bow','meteor','ดาวตกถล่มรอบเป้า'],['lg_reap','กริชปลิดวิญญาณ','dagger','execute','ศัตรูทั่วไปที่ HP ต่ำกว่า 15% ตายทันที'],['lg_judge','ตะบองพิพากษา','mace','holy','ลำแสงพิพากษาแรงพิเศษต่อบอส'],['lg_night','กรงเล็บราตรี','katar','clone','เงาแฝดฟันซ้ำ'],['lg_inferno','ขวานเพลิงกัลป์','axe','inferno','วงเพลิงเผาศัตรูรอบเป้า'],['lg_split','ขวานผ่าพสุธา','axe','execute','ศัตรูทั่วไปที่ HP ต่ำกว่า 15% ตายทันที'],['lg_glacier','หอกธารน้ำแข็ง','spear','frost','แช่แข็งเป้าหมายและระเบิดน้ำแข็ง']];
const LGFX={chain:'#bfe0ff',feast:'#ff5a6a',meteor:'#ff9a3a',clone:'#a080ff',execute:'#e0e0e0',holy:'#fff2a0',inferno:'#ff6a2a',frost:'#9ae8ff'};
for(const[id,n,wt,fx,d]of LGW){const mag=wt==='staff';IT[id]={n,t:'eq',s:'w',wt,lv:110,gr:5,il:150,lgd:fx,u:1,x:1,b:{},sl:TWOH.includes(wt)?2:1,p:200000,
 atk:mag?190:Math.round(560*({bow:1,katar:1.05,dagger:.85,axe:1.1,spear:1.05,mace:1,sword:1}[wt]||1)),matk:mag?640:0,hue:{chain:205,feast:350,meteor:20,clone:265,execute:0,holy:50,inferno:12,frost:190}[fx],d:'ตำนาน · '+d};
 const b=IT[id].b;if(mag){b.int=18;b.matkPct=10}else{b.str=14;b.atkPct=8}b.crit=6;b.boss=8}
try{it('tmapf',{n:'เศษแผนที่สมบัติ',t:'etc',p:0,d:'รวม 4 ชิ้นที่กระดานค่าหัว (แท็บสมบัติ) ได้แผนที่ขุดสมบัติ'})}catch(e){}
