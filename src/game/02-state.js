// ================= STATE =================
const KEY='or_save_v1';
let P=null,S=null,gt=0;
const RT={mobs:[],fx:[],tx:[],q:[],log:[],bf:{},cd:{},deco:[],gen:0,acd:0,reg:1,sv:15,hd:0,hitT:-9,pauseT:0,potT:0,portT:0,shield:0,face:1,swing:-9,tab:null,card:null,win:null,dirty:1,cx:0,cy:0,z:1,pt:[],cdt:{},solid:[],gnd:null,loot:[],bots:[],pst:{},amb:[],shk:0,endow:null,dt:0,vend:null};
const HAIR=['#5a3a2a','#2a2a2a','#c88a3a','#e0c070','#8a2a2a','#3a5a9a'];
function newP(name){return{name,hair:HAIR[RI(0,5)],job:'novice',blv:1,jlv:1,bx:0,jx:0,stp:2,skp:0,st:{str:1,agi:1,vit:1,int:1,dex:1,luk:1},sk:{},hot:[null,null,null,null],inv:[{id:'rpot',q:10},{id:'wing',q:2}],eq:{w:{id:'knife',r:0,c:[]},a:{id:'shirt',r:0,c:[]}},z:500,map:0,x:500,y:620,hp:40,sp:11,vis:[0],kc:{},q:[],mvp:{},auto:false,mvpk:0,story:0,sprog:0,sdone:0,skins:[],wear:{},tt:[],title:null,ce:{},nk:0,maxref:0,af:{},amvp:false,apick:true,ahp:40,asp:30}}
function save(){if(!P||!P.name)return;try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}}
function load(){try{const s=localStorage.getItem(KEY);if(s)return JSON.parse(s)}catch(e){}return null}
const maxJ=()=>JOBS[P.job].t?50:10;
const refAtk=d=>d.atk<50?3:d.atk<100?5:d.atk<150?7:10;
const inLine=j=>line(P.job).includes(j);

// refine bonus: every + adds real stats; +8 and up count 1.5x; weapon +7/+10 also crit
