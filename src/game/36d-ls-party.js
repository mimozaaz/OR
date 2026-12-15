// Living server (70-living-server.js): bot players who joined the party are saved in P.party with lsv:1.
// ptMk() needs them in ROSTER, and the first enterMap runs before file 70 loads, so restore them here.
function lsFixParty(){if(!P||!P.party)return;for(const pm of P.party)if(pm.lsv&&!ROSTER.find(x=>x.n===pm.n)){const r=P.lsv&&P.lsv.R?P.lsv.R.find(x=>x.n===pm.n):null;ROSTER.push({n:pm.n,role:pm.role,j:r&&JOBS[r.j]&&JOBS[r.j].t>=1?r.j:'knight',bio:'ผู้เล่นในเซิร์ฟ',say:['ไปต่อ!','มาอีกฝูง','ยาหมดแล้ว แป๊บ'],lsv:1})}}
mw('enterMap',function(next,...a){try{lsFixParty()}catch(e){}return next(...a)});
