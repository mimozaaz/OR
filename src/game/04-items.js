// ================= ITEMS =================
// random bonus stats: quality 0 normal .. 4 legendary, 1 affix per quality step
const QN=['','ดี','หายาก','ยอดเยี่ยม','ตำนาน'],QC=['#e8e2d4','#9fe08f','#6ab8ff','#c08aff','#ffb34a'];
const AFX=[['str',1,6,'*'],['agi',1,6,'*'],['vit',1,6,'*'],['int',1,6,'*'],['dex',1,6,'*'],['luk',1,6,'*'],['atk',4,24,'w r'],['matk',4,24,'w r'],['atkPct',2,8,'w'],['matkPct',2,8,'w'],['crit',1,6,'w r h'],['aspd',2,8,'w f r'],['hit',4,14,'w h'],['flee',3,12,'f g a'],['hpPct',3,10,'a sh g h'],['spPct',3,10,'a h r'],['def',1,6,'a sh f g'],['mdef',2,8,'h g sh'],['boss',3,10,'w r'],['spd',2,6,'f'],['ls',1,3,'w']];
function rollBx(e,boost){const d=IT[e.id];if(!d||d.t!=='eq')return e;const b=typeof boost==='number'?boost:0;let r=Math.random(),q=r<.01+b*.02?4:r<.05+b*.06?3:r<.17+b*.12?2:r<.45+b*.15?1:0;if(b>=1)q=Math.max(1,q);if(!q)return e;
 const pool=AFX.filter(a=>a[3]==='*'||a[3].split(' ').includes(d.s)),sc=1+(d.lv||1)/40,bx={};for(let i=0;i<q&&pool.length;i++){const k=RI(0,pool.length-1),a=pool.splice(k,1)[0];bx[a[0]]=Math.max(1,Math.round(R(a[1],a[2])*(a[0].endsWith('Pct')||['crit','aspd','boss','spd','ls'].includes(a[0])?1:sc)))}e.q=q;e.bx=bx;return e}
const bxTxt=e=>e&&e.bx?`<b style="color:${QC[e.q||0]}">${bonusTxt(e.bx)}</b>`:'';
const cnt=id=>P.inv.reduce((a,e)=>a+(e.id===id?(e.q||1):0),0);
function addItem(id,q=1,roll){if(id==='zeny'){P.z+=q;return}if(IT[id].t==='eq'){for(let i=0;i<q;i++){const e={id,r:0,c:[]};if(roll)rollBx(e,roll);P.inv.push(e)}}else{const e=P.inv.find(e=>e.id===id);if(e)e.q+=q;else P.inv.push({id,q})}RT.dirty=1}
function stkKey(e){const d=IT[e.id];if(!d||d.t!=='eq')return e.id;if(e.r||(e.c&&e.c.length)||e.bx||e.lk)return null;return e.id+'|'+(e.q||0)}
function bagMax(){return 100+(P.bagX||0)*20}
function bagUsed(){const k=new Set();let n=0;for(const e of P.inv){const s=stkKey(e);if(s==null)n++;else if(!k.has(s)){k.add(s);n++}}return n}
function bagFits(id){if(id==='zeny')return true;const d=IT[id];if(!d)return true;if(d.t!=='eq'&&P.inv.some(e=>e.id===id))return true;return bagUsed()<bagMax()}
function sellCands(mode){const out=[];P.inv.forEach((e,i)=>{const d=IT[e.id];if(!d||d.t!=='eq'||Object.values(P.eq).includes(e)||e.lk||e.r||(e.c&&e.c.length)||d.x||GEARFX[e.id]||(e.q||0)>=3)return;if(mode==='weak'){const cur=P.eq[d.s];if(cur&&eqScore(e)<eqScore(cur))out.push(i)}else if(mode==='nouse'){if(typeof famOk==='function'&&!famOk(d))out.push(i)}});return out}
function dec(i,n=1){const e=P.inv[i];if(!e)return;e.q=(e.q||1)-n;if(e.q<=0)P.inv.splice(i,1);RT.dirty=1}
function decId(id,n=1){const i=P.inv.findIndex(e=>e.id===id);if(i>=0)dec(i,n)}
const bestPot=()=>['wpot','ypot','opot','rpot'].find(id=>cnt(id)>0);
const buyP=id=>Math.ceil(IT[id].p*(1-S.disc/100)*(typeof pkPM==='function'?pkPM():1));
const sellP=d=>Math.floor(d.p/2*(1+S.over/100));
const twoH=()=>P.eq.w&&TWOH.includes(IT[P.eq.w.id].wt);
function canEq(d){return(d.lv||1)<=PL()&&(d.s!=='w'||JOBS[P.job].w.includes(d.wt))&&(d.s!=='sh'||!twoH())}
function useItem(i){const e=P.inv[i];if(!e||P.dead)return;const d=IT[e.id];
 if(d.hp){if(P.hp>=S.maxhp)return msg('HP เต็มแล้ว','#9cf');const a=Math.round(d.hp*(1+S.vit*.02)+(d.hpP||0)/100*S.maxhp);P.hp=Math.min(S.maxhp,P.hp+a);txt(P.x,P.y-44,'+'+a,'#7f7')}
 else if(d.spr){if(P.sp>=S.maxsp)return msg('SP เต็มแล้ว','#9cf');P.sp=Math.min(S.maxsp,P.sp+d.spr);txt(P.x,P.y-44,'+'+d.spr+' SP','#8cf')}
 else if(d.cure){if(!Object.values(RT.pst).some(t=>t>gt))return msg('ไม่มีสถานะผิดปกติ','#9cf');RT.pst={};msg('หายจากสถานะผิดปกติแล้ว','#7fe07f')}
 else if(d.endow){RT.endow={el:d.endow,t:gt+300};calc();msg('อาวุธเปลี่ยนเป็นธาตุ'+ELN[d.endow]+' 5 นาที',ELC[d.endow]);fx(P.x,P.y,50,ELC[d.endow])}
 else if(d.fx==='town'){dec(i);enterMap(0,500,620);hideWin();return}
 else if(d.fx==='bind'){if(MAPS[P.map].town)return msg('ใช้ในเมืองไม่ได้','#f99');if(!bindMob(d.g))return}
 else if(d.fx==='summon'||d.fx==='summonB'){if(!summon(d.fx==='summonB'))return msg('ใช้ในเมืองไม่ได้','#f99')}
 else if(d.fx==='fly'){if(MAPS[P.map].town)return msg('ใช้ในเมืองไม่ได้','#f99');const M=MAPS[P.map];P.x=R(80,M.sz-80);P.y=R(80,M.sz-80);RT.tg=RT.mv=null;fx(P.x,P.y,40,'#bfe8ff')}
 dec(i);if(RT.win)refresh()}
function usePot(t,auto){if(gt<RT.potT||P.dead)return;const id=t==='hp'?bestPot():(cnt('bpot')?'bpot':null);if(!id){if(!auto)msg('ไม่มียา ซื้อได้ที่ร้านค้าในเมือง','#f99');return}useItem(P.inv.findIndex(e=>e.id===id));dailyHit('pot');RT.potT=gt+.4}
function refLine(e){const d=IT[e.id];return e&&e.r&&d&&d.t==='eq'?refTxt(d,e.r):''}
function itemName(e){const d=IT[e.id];return(e.r?'+'+e.r+' ':'')+(e.q&&d.t==='eq'&&QN[e.q]?QN[e.q]+' ':'')+d.n+(d.sl?` [${(e.c||[]).length}/${d.sl}]`:'')}
const bonusTxt=b=>b?Object.entries(b).map(([k,v])=>`${BL[k]||k} +${v}`).join(', '):'';
function eqInfo_core(d){const a=[];if(d.wt)a.push(WT[d.wt]);if(d.atk)a.push('ATK '+d.atk);if(d.matk)a.push('MATK '+d.matk);if(d.def)a.push('DEF '+d.def);if(d.b)a.push(bonusTxt(d.b));if(d.lv>1)a.push('Lv '+d.lv);return a.join(' · ')}
const cardsTxt=e=>e.c&&e.c.length?'การ์ด: '+e.c.map(c=>IT[c].n.replace('การ์ด','')).join(', ')+' · ':'';
const useTxt=d=>d.fish>=0?'ปลา · ทำอาหารที่ชาวประมงเฒ่า หรือขาย':d.fish===-2?'เหยื่อตกปลา':d.mat?'วัตถุดิบ · ใช้ที่นักปรุงยาและช่างหลอม':d.t==='etc'?'ใช้ตีบวกที่ช่าง':d.hp?'ฟื้น HP '+d.hp+(d.hpP?' + '+d.hpP+'% ของ MaxHP':''):d.spr?'ฟื้น SP '+d.spr:d.cure?'แก้สถานะผิดปกติทั้งหมด':d.endow?'อาวุธเป็นธาตุ'+ELN[d.endow]+' 5 นาที':d.fx==='town'?'กลับเมืองทันที':'สุ่มตำแหน่งในแมพ';
function allEq(){return[...Object.entries(P.eq).filter(([s,e])=>e).map(([s,e])=>['e'+s,e]),...P.inv.map((e,i)=>['i'+i,e]).filter(([r,e])=>IT[e.id].t==='eq')]}
const getRef=r=>r[0]==='e'?P.eq[r.slice(1)]:P.inv[+r.slice(1)];
function delRef(r){if(r[0]==='e')P.eq[r.slice(1)]=null;else P.inv.splice(+r.slice(1),1)}
function equip(i){const e=P.inv[i];if(!e)return;const d=IT[e.id];if(!canEq(d))return msg('สวมไม่ได้','#f99');
 P.inv.splice(i,1);if(P.eq[d.s])P.inv.push(P.eq[d.s]);P.eq[d.s]=e;
 if(d.s==='w'&&TWOH.includes(d.wt)&&P.eq.sh){P.inv.push(P.eq.sh);P.eq.sh=null;msg('ถอดโล่ออก (อาวุธสองมือ)')}
 calc();msg('สวม '+itemName(e))}

