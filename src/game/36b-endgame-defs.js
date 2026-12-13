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
