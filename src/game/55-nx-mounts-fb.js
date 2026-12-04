// ===== mount front/back views =====
const MFB=new Map();
function mountFB(k,fr,wf,view){const key=k+view+fr+'|'+wf;let r=MFB.get(key);if(r)return r;const s=MSPEC[k];
 const mkL=()=>{const[c,g]=mk(MW,MH);const P=(col,X,Y,w=1,h=1)=>{if(col){g.fillStyle=col;g.fillRect(Math.round(X)+OX,Math.round(Y)+OY,w,h)}};
  const E=(a,b2,rx,ry,col)=>{for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++)if(x*x/(rx*rx+.4)+y*y/(ry*ry+.4)<=1)P(col,a+x,b2+y)};
  const T=(a,b2,c2,col)=>{const mnx=Math.floor(Math.min(a[0],b2[0],c2[0])),mxx=Math.ceil(Math.max(a[0],b2[0],c2[0])),mny=Math.floor(Math.min(a[1],b2[1],c2[1])),mxy=Math.ceil(Math.max(a[1],b2[1],c2[1]));const ar=(b2[0]-a[0])*(c2[1]-a[1])-(c2[0]-a[0])*(b2[1]-a[1]);if(!ar)return;
   for(let y=mny;y<=mxy;y++)for(let x=mnx;x<=mxx;x++){const p=[x+.5,y+.5],w0=((b2[0]-p[0])*(c2[1]-p[1])-(c2[0]-p[0])*(b2[1]-p[1]))/ar,w1=((c2[0]-p[0])*(a[1]-p[1])-(a[0]-p[0])*(c2[1]-p[1]))/ar,w2=1-w0-w1;if(w0>=0&&w1>=0&&w2>=0)P(col,x,y)}};
  const L=(a,b2,col)=>{const n=Math.max(Math.abs(b2[0]-a[0]),Math.abs(b2[1]-a[1]))|0;for(let i=0;i<=n;i++){const q=n?i/n:0;P(col,a[0]+(b2[0]-a[0])*q,a[1]+(b2[1]-a[1])*q)}};
  return{c,P,E,T,L}};
 const A=mkL(),H=mkL(),C=MW/2-OX,b=fr%2,LF=[0,1,0,1][fr],q=s.t==='q',bear=s.t==='bear',drg=s.t==='drg';
 const legW=bear?6:drg?5:4,legL=bear?8:10,top=bear?26:24;
 const leg=(Z,x,lift,col)=>{Z.P(col,x,top+b,legW,legL-b-lift);Z.P(s.be||s.l,x-1,top+legL-lift-2,legW+1,2);Z.P(s.dd,x-1,top+legL-lift-1,1,1);Z.P(s.dd,x+legW-1,top+legL-lift-1,1,1)};
 const wings=Z=>{const f=[0,1,2,1][wf],big=s.big?1.25:1;for(const sd of[-1,1]){const r1=[C+sd*3,13+b],r2=[C+sd*4,21+b],tip=[C+sd*22*big,[-7,3,15,3][f]+b],t2=[C+sd*19*big,tip[1]+9],t3=[C+sd*12,22+b+(f===2?4:0)];
  Z.T(r1,tip,t2,s.w);Z.T(r1,t2,t3,s.w);Z.T(r1,t3,r2,s.w);const sh=(p,k2)=>[r1[0]+(p[0]-r1[0])*k2,r1[1]+(p[1]-r1[1])*k2];Z.T(r1,sh(tip,.85),sh(t2,.88),s.w2);Z.T(r1,sh(t2,.88),sh(t3,.85),s.w2);Z.T(r1,sh(tip,.5),sh(t2,.55),s.w3);for(const tp of[tip,t2,t3])Z.L(r1,tp,s.dd);Z.P(s.hr,tip[0],tip[1])}};
 const blanket=Z=>{Z.P(s.blk,C-10,15+b,20,4);Z.P(s.blk2,C-10,19+b,20,1);for(let i=0;i<20;i+=2)Z.P(s.blk2,C-10+i,20+b,1,1);Z.P('#5a3418',C-6,13+b,12,2);Z.P('#8a5428',C-6,13+b,12,1)};
 if(view==='d'){
  if(drg)wings(A);
  leg(A,C-7,LF,s.d);leg(A,C+3,1-LF,s.d);
  A.E(C,20+b,bear?12:10,bear?8:7,s.b);A.E(C,24+b,7,3,s.be);if(q)for(let x=C-9;x<C+10;x++)if((x*7)%5===0)A.P(s.d,x,22+b);if(drg)for(let x=C-8;x<=C+8;x+=3)A.P(s.d,x,18+b);
  blanket(A);
  leg(A,C-6,1-LF,s.b);leg(A,C+2,LF,s.b);
  // head layer (in front of rider)
  if(q){H.E(C,22+b,5,5,s.b);H.E(C,25+b,3,3,s.be);for(let i=-2;i<=2;i++)H.T([C+i*2-1,18+b],[C+i*2+1,18+b],[C+i*2,22+b+Math.abs(i)],s.mane);
   H.E(C,15+b,5,4,s.b);H.P(s.be,C-2,17+b,5,3);H.P(s.dd,C-1,18+b,3,1);H.P('#ffffff',C-1,20+b,1,1);H.P('#ffffff',C+1,20+b,1,1);H.P(s.eye,C-3,14+b,2,1);H.P(s.eye,C+2,14+b,2,1);H.P('#ffffff',C-3,14+b,1,1);H.P('#ffffff',C+2,14+b,1,1);
   H.T([C-6,13+b],[C-3,13+b],[C-5.5,7+b],s.b);H.T([C+3,13+b],[C+6,13+b],[C+5.5,7+b],s.b);H.T([C-5,12+b],[C-4,12+b],[C-5,9+b],s.ear);H.T([C+4,12+b],[C+5,12+b],[C+5,9+b],s.ear);
   if(s.acc){H.P(s.acc,C-4,21+b,9,2);H.P('#f0d060',C-1,23+b,2,2)}H.L([C-4,18+b],[C-9,15+b],'#3a2210');H.L([C+4,18+b],[C+9,15+b],'#3a2210')}
  else if(bear){H.E(C,16+b,6,5,s.b);H.E(C,19+b,3,2,s.l);H.P('#1a1a2a',C-1,18+b,3,1);H.P(s.eye,C-3,14+b,2,1);H.P(s.eye,C+2,14+b,2,1);H.P('#ffffff',C-3,14+b,1,1);H.P('#ffffff',C+2,14+b,1,1);
   H.E(C-5,11+b,2,2,s.b);H.E(C+5,11+b,2,2,s.b);H.P('#e0a8b8',C-5,11+b,1,1);H.P('#e0a8b8',C+5,11+b,1,1);H.P(s.acc,C-4,21+b,9,2);H.P('#e8faff',C-1,22+b,2,2)}
  else{H.E(C,22+b,3,4,s.b);H.E(C,23+b,2,3,s.be);H.E(C,16+b,5,4,s.b);H.P(s.b,C-3,18+b,7,3);H.P(s.be,C-3,20+b,7,1);H.P('#ffffff',C-2,20+b,1,1);H.P('#ffffff',C+2,20+b,1,1);H.P(s.dd,C-1,19+b,1,1);H.P(s.dd,C+1,19+b,1,1);
   H.P(s.eye,C-4,15+b,2,1);H.P(s.eye,C+3,15+b,2,1);H.P(s.dd,C-4,14+b,2,1);H.P(s.dd,C+3,14+b,2,1);H.L([C-3,12+b],[C-6,6+b],s.hr);H.L([C+3,12+b],[C+6,6+b],s.hr);H.P(s.hr,C-7,5+b,2,1);H.P(s.hr,C+6,5+b,2,1);
   if(k==='drake'){H.P('#c8a040',C-2,12+b,5,1);H.P('#f0d060',C-1,12+b,3,1)}else{H.T([C-2,12+b],[C+2,12+b],[C,8+b],s.w2)}}
 }else{ // back view
  if(drg)wings(A);
  leg(A,C-6,1-LF,s.d);leg(A,C+2,LF,s.d);
  if(q||bear){A.T([C-3,8+b],[C-1,8+b],[C-2.5,3+b],s.d);A.T([C+1,8+b],[C+3,8+b],[C+2.5,3+b],s.d)}
  A.E(C,20+b,bear?12:10,bear?8:7,s.b);A.P(s.l,C-6,13+b,12,1);if(drg)for(let y=13;y<26;y+=3)A.T([C-1,y+b],[C+1,y+b],[C,y-3+b],s.sp);
  blanket(A);
  leg(A,C-7,LF,s.b);leg(A,C+3,1-LF,s.b);
  if(q){const sw=Math.sin(fr*1.6)*1.5;A.E(C+sw,25+b,3,4,s.b);A.E(C+sw*1.4,29+b,2,3,s.l)}
  else if(bear)A.E(C,25+b,2,2,s.b);
  else{for(let i=0;i<8;i++){const sw=Math.sin(i*.6+fr*1.5)*1.2;A.E(C+sw,25+b+i*1.3,Math.max(1,3-i/3),1,s.b);if(i%3===1)A.P(s.sp,C+sw,24+b+i*1.3)}A.T([C-3,34+b],[C+3,34+b],[C,37+b],s.sp)}}
 shadeOutline(A.c);shadeOutline(H.c);r={base:A.c,head:view==='d'?H.c:null};MFB.set(key,r);if(MFB.size>300)MFB.clear();return r}

const NXM={dir:'r',lr:'r',px:null,py:null,b:0,seat:null,head:null};
const _dm=drawMount;
drawMount=function(){NXM.head=null;try{const k=P.mnt,s=MSPEC[k];if(!s||P.dead)return _dm();
 if(NXM.px!=null){const dx=P.x-NXM.px,dy=P.y-NXM.py;if(Math.hypot(dx,dy)>.25){if(Math.abs(dy)>Math.abs(dx)*1.15)NXM.dir=dy>0?'d':'u';else{NXM.dir=dx>0?'r':'l';NXM.lr=NXM.dir}}}NXM.px=P.x;NXM.py=P.y;
 const mv=RT.moving,fr=mv?Math.floor(gt*10)%4:0,wf=Math.floor(gt*(mv?7:2.5))%4;NXM.b=fr%2;const gy=P.y+2,v=NXM.dir;
 cx.globalAlpha=.25;el(P.x,gy,22,5,'#000');cx.globalAlpha=1;const sm=cx.imageSmoothingEnabled;cx.imageSmoothingEnabled=false;
 const X0=Math.round(P.x-MW/2*SC),Y0=Math.round(gy-GR*SC);
 if(v==='l'||v==='r'){const c=mountCv(k,fr,s.t==='drg'?wf:0,v==='l');cx.drawImage(c,X0,Y0,MW*SC,MH*SC);const sxw=(s.sx+OX-MW/2)*SC*(v==='r'?1:-1);NXM.seat={x:P.x+sxw,y:gy-(GR-s.seat)*SC+2}}
 else{const r=mountFB(k,fr,s.t==='drg'?wf:0,v);cx.drawImage(r.base,X0,Y0,MW*SC,MH*SC);NXM.seat={x:P.x,y:gy-(GR-s.seat)*SC+2};if(r.head)NXM.head={c:r.head,x:X0,y:Y0}}
 cx.imageSmoothingEnabled=sm;mountFx(s,P.x,gy,v)}catch(e){console.error(e);_dm()}};

