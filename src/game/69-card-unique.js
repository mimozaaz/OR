// ===== การ์ดทุกใบค่าไม่ซ้ำกัน: ใบที่ค่าซ้ำกับใบอื่นจะได้ชุดค่าใหม่ตามช่อง ธาตุ และเลเวลของมอน =====
(()=>{try{
 const POOL={w:['atk','atkPct','matkPct','crit','hit','boss','dbl','pois','ls','str','dex','int'],a:['def','mdef','hpPct','vit','red','hpr','str'],h:['int','spPct','mdef','luk','expb','spr','dex'],g:['dex','hit','aspd','crit','atk','str','agi'],f:['agi','flee','spd','hpPct','luk','vit'],r:['luk','drop','expb','crit','matkPct','atkPct','aspd'],sh:['def','mdef','red','vit','hpPct']};
 const ELS={fire:'str',water:'int',wind:'agi',earth:'vit',holy:'int',shadow:'agi',ghost:'int',undead:'vit',poison:'dex',neu:'dex'};
 const val=(k,n)=>['atkPct','matkPct','hpPct','spPct','boss','drop','expb'].includes(k)?Math.max(2,Math.round(n*2.2)):['red','aspd','spd','dbl','pois','ls'].includes(k)?Math.max(1,Math.round(n*1.1)):['crit'].includes(k)?Math.max(2,Math.round(n*1.5)):['atk','def','mdef','hit','flee','hpr','spr'].includes(k)?Math.max(3,Math.round(n*4)):Math.max(1,Math.round(n));
 const hsh=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h};
 const sig=d=>d.s+JSON.stringify(Object.keys(d.b||{}).sort().map(k=>[k,d.b[k]]));const seen=new Set();let fixed=0;
 const ids=Object.keys(IT).filter(id=>IT[id].t==='card');
 for(const id of ids){const d=IT[id];let g=sig(d);if(!seen.has(g)){seen.add(g);continue}
  const m=MB[id.replace(/^c_/,'')]||{},lv=m.lv||20,n=1+lv/25*(m.boss?1.6:1),pool=POOL[d.s]||POOL.a;let sd=hsh(id),tries=0;
  const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
  do{const b={},main=ELS[m.el||'neu'];if(main&&(d.s!=='w'||rnd()<.6))b[main]=val(main,n);const want=m.boss?3:2;while(Object.keys(b).length<want){const k=pool[Math.floor(rnd()*pool.length)];if(!b[k])b[k]=val(k,n*(.8+rnd()*.5))}d.b=b;g=sig(d)}while(seen.has(g)&&++tries<20);seen.add(g);fixed++}
 if(typeof calc==='function'&&P&&P.name)calc();window.__cardFixed=fixed;
}catch(e){console.error('card unique',e)}})();
