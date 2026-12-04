// ===== ทวีปสนธยา: items + monsters (must exist before save load) =====
(()=>{try{
const W_=(id,n,wt,atk,lv,o={})=>it(id,Object.assign({n,t:'eq',s:'w',wt,atk,sl:1,lv,p:lv*900,x:1},o));
const A_=(id,n,s,def,lv,o={})=>it(id,Object.assign({n,t:'eq',s,def,sl:1,lv,p:lv*900,x:1},o));
it('duskshard',{n:'เศษผลึกสนธยา',t:'etc',p:2500});it('duskcore',{n:'แกนสนธยา',t:'etc',p:12000});
W_('nxsw','ดาบขุนศึกเถื่อน','sword',245,105,{b:{str:5,crit:5}});
W_('nxdg','มีดสั้นกัปตันวิญญาณ','dagger',175,112,{b:{agi:6,crit:6}});
W_('nxst','คทาสุริยันดับ','staff',95,122,{matk:270,b:{int:7}});
W_('nxmc','คทาเหล็กบาทหลวงดำ','mace',215,124,{matk:130,b:{int:4,vit:4}});
W_('nxbw','ธนูนักล่าราตรี','bow',230,132,{b:{dex:7}});
W_('nxkt','กรงเล็บแวมไพร์','katar',240,134,{b:{crit:12,agi:4}});
W_('nxsp','หอกอัศวินทมิฬ','spear',280,142,{b:{str:6,hit:12}});
W_('nxax','ขวานราชากระดูก','axe',295,148,{b:{str:7,vit:3}});
A_('nxhat','หมวกกัปตันวิญญาณ','h',6,115,{b:{luk:6,hpPct:8}});
A_('nxboot','รองเท้าเงาสังหาร','f',7,125,{b:{agi:5,flee:10}});
A_('nxcape','ผ้าคลุมเจ้าชายเนรเทศ','g',8,135,{b:{agi:6,flee:15,mdef:6}});
A_('nxar','เกราะสนธยา','a',24,140,{b:{vit:7,hpPct:15}});
A_('nxring','แหวนสุริยัน','r',0,125,{b:{int:6,matkPct:10}});
A_('nxring2','แหวนราชากระดูก','r',0,150,{b:{str:6,int:6,atkPct:8,matkPct:8}});
const C=(id,n,lv,spr,el,o)=>{mb(id,n,lv,'humn','#888888',Object.assign({spr,el,nx:1,ms:o.boss?1.75:o.mini?1.3:.95,sz:o.boss?3:1.5,h:o.boss?150:80,aggro:1,spd:70,hpM:1.6,atkM:1.4,defM:1.4},o));const d=MB[id];it('c_'+id,{n:'การ์ด'+n,t:'card',s:d.card[0],b:d.card[1],p:o.boss?30000:8000})};
const dr=(...x)=>[['duskshard',40],['ore2',4],['wpot',4],...x];
// 1 ทุ่งเถ้าสงคราม
C('n_gsword','ทหารหนีทัพ',101,'g_sword','neu',{drops:dr(['nxsw',.05]),card:['w',{atk:22,str:2}]});
C('n_garcher','พลธนูไร้นาย',103,'g_archer','wind',{spd:75,drops:dr(['nxbw',.03]),card:['g',{dex:5,hit:10}]});
C('n_gthief','โจรเถ้าธุลี',106,'g_thief','shadow',{spd:95,drops:dr(['nxdg',.04]),card:['f',{agi:5,flee:10}]});
C('n_htusk','คนเถื่อนงาช้าง',108,'h_tusk','earth',{hpM:2.2,spd:55,drops:dr(['nxax',.02]),card:['a',{vit:5,hpPct:8}]});
C('n_gsmith','ช่างเหล็กกบฏ',107,'g_smith','fire',{drops:dr(['ore',20],['ore2',10]),card:['w',{atkPct:6}]});
C('n_hgale','นักรบสายลมเถ้า',109,'h_gale','wind',{spd:100,drops:dr(['nxboot',.05]),card:['f',{agi:4,spd:6}]});
C('n_hwrath','วิญญาณพิโรธ',110,'h_wrath','shadow',{n2:1,hpM:2,drops:dr(['duskcore',8]),card:['r',{atkPct:6,crit:4}]});
C('n_swarlord','ขุนศึกเถื่อนบรากา',112,'s_warlord','earth',{boss:1,hpM:36,atkM:2.4,spd:70,drops:[['nxsw',25],['nxax',10],['duskcore',100],['ore',100],['ore2',80],['sc3',30]],card:['w',{str:6,atkPct:8}]});
// 2 ท่าเรือวิญญาณ
C('n_gmerch','พ่อค้าตลาดมืด',111,'g_merch','neu',{drops:dr(['duskshard',30],['sc2',6]),card:['r',{luk:6,crit:3}]});
C('n_hmarau','โจรปล้นทะเล',113,'h_marau','water',{spd:90,drops:dr(['nxdg',.05]),card:['w',{crit:6,atk:15}]});
C('n_hswordl','นักดาบคลั่งทะเล',116,'h_swordl','water',{atkM:1.6,drops:dr(['nxsw',.05]),card:['w',{str:4,atk:18}]});
C('n_sronin','โรนินไร้นาย',118,'s_ronin','wind',{spd:95,atkM:1.7,drops:dr(['nxhat',.04]),card:['h',{agi:4,crit:5}]});
C('n_hdrift','ดาบพเนจร',117,'h_drift','neu',{drops:dr(['nxsw',.06]),card:['w',{hit:15,atk:12}]});
C('n_hbows','พลธนูโจรสลัด',115,'h_bows','water',{drops:dr(['nxbw',.05]),card:['g',{dex:4,flee:8}]});
C('n_hmirror','เงาสะท้อนจมน้ำ',120,'h_mirror','water',{n2:1,hpM:2,drops:dr(['duskcore',8]),card:['a',{mdef:8,hpPct:6}]});
C('n_spirate','กัปตันวิญญาณมาร์ลา',122,'s_pirate','water',{boss:1,hpM:38,atkM:2.5,spd:80,drops:[['nxhat',25],['nxdg',15],['duskcore',100],['ore',100],['ore2',90],['sc3',35]],card:['h',{luk:8,crit:6,hpPct:6}]});
// 3 อารามจันทราดับ
C('n_gacol','แม่ชีนอกรีต',121,'g_acol','holy',{drops:dr(['nxmc',.04]),card:['a',{int:4,mdef:6}]});
C('n_gpriest','บาทหลวงดำ',123,'g_priest','shadow',{drops:dr(['nxmc',.05]),card:['h',{int:5,matkPct:5}]});
C('n_hsage','ปราชญ์เมฆา',126,'h_sage','wind',{spd:55,drops:dr(['nxst',.04]),card:['g',{int:6,sp:8}]});
C('n_spilgrim','ผู้แสวงบุญไร้หน้า',128,'s_pilgrim','holy',{hpM:2.1,spd:50,drops:dr(['nxring',.03]),card:['a',{vit:5,mdef:8}]});
C('n_salch','นักเล่นแร่คลั่ง',127,'s_alchemist','poison',{drops:dr(['wpot',20]),card:['r',{int:5,dex:5}]});
C('n_gmage','นักเวทนอกรีต',125,'g_mage','fire',{drops:dr(['nxst',.05]),card:['w',{matkPct:8}]});
C('n_hepriest','นักบวชเงา',130,'h_epriest','shadow',{n2:1,hpM:2,drops:dr(['duskcore',8]),card:['h',{int:6,matkPct:6}]});
C('n_ssunmage','สุริยเทพผู้หลงทาง',132,'s_sunmage','fire',{boss:1,hpM:40,atkM:2.6,spd:60,drops:[['nxst',25],['nxring',15],['duskcore',100],['ore',100],['ore2',90],['sc4',8]],card:['w',{int:8,matkPct:12}]});
// 4 ป่าโลหิตราตรี
C('n_ghunter','นักล่าหลงป่า',131,'g_hunter','earth',{drops:dr(['nxbw',.05]),card:['g',{dex:6,crit:3}]});
C('n_hvamp','แวมไพร์ปีกโลหิต',133,'h_vamp','shadow',{spd:100,drops:dr(['nxkt',.04]),card:['w',{atkPct:7,crit:4}]});
C('n_svhunter','นักล่าแวมไพร์คลั่ง',136,'s_vhunter','holy',{atkM:1.7,drops:dr(['nxbw',.05]),card:['g',{dex:5,hit:12}]});
C('n_sdryad','ดรายแอดต้องสาป',138,'s_dryad','earth',{hpM:2,drops:dr(['nxcape',.03]),card:['a',{hpPct:10,vit:3}]});
C('n_srose','กุหลาบเหล็ก',137,'s_rose','fire',{atkM:1.8,drops:dr(['nxkt',.05]),card:['w',{str:5,crit:5}]});
C('n_hjade','นักรบหยกเลือด',135,'h_jade','earth',{drops:dr(['nxboot',.05]),card:['f',{vit:4,agi:4}]});
C('n_gassn','มือสังหารราตรี',139,'g_assassin','shadow',{spd:110,drops:dr(['nxkt',.06]),card:['f',{agi:6,crit:4}]});
C('n_hveil','เงาผ้าคลุมแดง',140,'h_veil','shadow',{n2:1,hpM:2,drops:dr(['duskcore',8]),card:['g',{flee:15,agi:4}]});
C('n_sprince','เจ้าชายผู้ถูกเนรเทศ',142,'s_prince','shadow',{boss:1,hpM:42,atkM:2.7,spd:85,drops:[['nxcape',25],['nxkt',15],['duskcore',100],['ore',100],['ore2',100],['sc4',10]],card:['g',{agi:8,flee:20,atkPct:5}]});
// 5 บัลลังก์กระดูก
C('n_gknight','อัศวินไร้วิญญาณ',141,'g_knight','undead',{defM:2,hpM:2,drops:dr(['nxsp',.04]),card:['a',{def:8,vit:4}]});
C('n_heknight','อัศวินทมิฬ',143,'h_eknight','shadow',{defM:2,atkM:1.7,drops:dr(['nxsp',.05]),card:['w',{str:6,atkPct:6}]});
C('n_hemage','จอมเวทอเวจี',146,'h_emage','shadow',{drops:dr(['nxst',.05]),card:['w',{int:6,matkPct:8}]});
C('n_heassn','มือสังหารเงา',148,'h_eassn','shadow',{spd:115,atkM:1.8,drops:dr(['nxkt',.05]),card:['f',{agi:6,crit:6}]});
C('n_sshadow','ผู้พิทักษ์เงา',147,'s_shadowguard','shadow',{defM:2.5,hpM:2.4,drops:dr(['nxar',.03]),card:['a',{def:10,hpPct:8}]});
C('n_gwizard','พ่อมดกระดูก',145,'g_wizard','undead',{drops:dr(['nxring2',.01]),card:['h',{int:7,sp:10}]});
C('n_hcknight','อัศวินคลั่งโลหิต',149,'h_cknight','fire',{atkM:1.9,drops:dr(['nxsp',.06]),card:['w',{str:5,crit:6}]});
C('n_hvigil','ผู้เฝ้ายามนิรันดร์',146,'h_vigil','holy',{defM:2.2,drops:dr(['nxar',.04]),card:['a',{mdef:10,def:6}]});
C('n_hoath','ผู้ผิดคำสาบาน',150,'h_oath','undead',{n2:1,hpM:2.2,drops:dr(['duskcore',10]),card:['w',{atkPct:8,matkPct:8}]});
C('n_sboneking','ราชากระดูกนิรันดร์',152,'s_boneking','undead',{boss:1,hpM:48,atkM:2.9,spd:65,drops:[['nxar',25],['nxring2',12],['nxax',15],['duskcore',100],['ore',100],['ore2',100],['sc4',15]],card:['a',{str:6,int:6,vit:6,atkPct:6,matkPct:6}]});
}catch(e){console.error('continent items',e)}})();
