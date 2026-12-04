// ================= QUESTS =================
function oneQ(){const have=P.q.map(q=>q.m);const pool=Object.values(MB).filter(d=>!d.boss&&!d.mini&&!d.n2&&!have.includes(d.id)&&!String(d.id).startsWith('pk_')&&mapOf(d.id)>=0).sort((a,b)=>Math.abs(a.lv-PL())-Math.abs(b.lv-PL())).slice(0,5);
 const d=pool[RI(0,pool.length-1)],n=RI(15,30);return{m:d.id,n,h:0,e:Math.round(expNext(Math.min(P.blv,98))*.008*n),z:d.lv*n*12}}
function newQ(){P.q=[];for(let i=0;i<3;i++)P.q.push(oneQ())}
const mapOf=id=>MAPS.findIndex(m=>m.mobs&&m.mobs.some(x=>x[0]===id));

