// ===== pixel mounts v2 =====
const MSPEC={
 wolf:{t:'q',b:'#5a5474',l:'#8a84a6',d:'#36304e',dd:'#241f36',be:'#a8a0c0',mane:'#2a2440',eye:'#ff4a4a',ear:'#c87a9a',blk:'#8a1e2a',blk2:'#e8c060',fx:'shadow',seat:22,sx:21},
 galeh:{t:'q',b:'#c8965a',l:'#e6bf86',d:'#8e5f34',dd:'#5e3c1e',be:'#f6e2bc',mane:'#a8743e',eye:'#3a2010',ear:'#e0a08a',blk:'#2a5aa8',blk2:'#f0d060',acc:'#c8322a',stripe:1,fx:'sand',seat:22,sx:21},
 bear:{t:'bear',b:'#eef2f8',l:'#ffffff',d:'#b4c0d8',dd:'#7c8aa8',be:'#ffffff',eye:'#1a1a2a',blk:'#3a7ac8',blk2:'#bfe8ff',acc:'#5ad0ff',fx:'frost',seat:19,sx:21},
 drake:{t:'drg',b:'#c8342a',l:'#f0644a',d:'#7e1a1a',dd:'#4a0c10',be:'#f6cc7a',be2:'#d8a050',w:'#7a1a1e',w2:'#f07a4a',w3:'#ffb070',eye:'#ffe060',hr:'#f4e6c4',sp:'#f0c040',legs:4,fx:'ember',seat:21,sx:20},
 wyvern:{t:'drg',b:'#7a3a92',l:'#ac68c4',d:'#4a1a62',dd:'#2c0a3e',be:'#f0b0d8',be2:'#c880b0',w:'#4e1e66',w2:'#d880c8',w3:'#ffc0ec',eye:'#7affea',hr:'#f6e0f0',sp:'#7affea',legs:2,big:1,fx:'arcane',seat:21,sx:20}};
const MCV=new Map(),MW=64,MH=48,OX=5,OY=8,GR=34+OY;
function mountCv(k,fr,wf,flip){const key=k+fr+'|'+wf+(flip?'f':'');let c=MCV.get(key);if(c)return c;const s=MSPEC[k];let g;[c,g]=mk(MW,MH);
 const P=(col,X,Y,w=1,h=1)=>{if(col){g.fillStyle=col;g.fillRect(Math.round(X)+OX,Math.round(Y)+OY,w,h)}};
 const E=(cx0,cy0,rx,ry,col)=>{for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++)if(x*x/(rx*rx+.4)+y*y/(ry*ry+.4)<=1)P(col,cx0+x,cy0+y)};
 const T=(a,b2,c2,col)=>{const mnx=Math.floor(Math.min(a[0],b2[0],c2[0])),mxx=Math.ceil(Math.max(a[0],b2[0],c2[0])),mny=Math.floor(Math.min(a[1],b2[1],c2[1])),mxy=Math.ceil(Math.max(a[1],b2[1],c2[1]));const ar=(b2[0]-a[0])*(c2[1]-a[1])-(c2[0]-a[0])*(b2[1]-a[1]);if(!ar)return;
  for(let y=mny;y<=mxy;y++)for(let x=mnx;x<=mxx;x++){const p=[x+.5,y+.5],w0=((b2[0]-p[0])*(c2[1]-p[1])-(c2[0]-p[0])*(b2[1]-p[1]))/ar,w1=((c2[0]-p[0])*(a[1]-p[1])-(a[0]-p[0])*(c2[1]-p[1]))/ar,w2=1-w0-w1;if(w0>=0&&w1>=0&&w2>=0)P(col,x,y)}};
 const L=(a,b2,col)=>{const n=Math.max(Math.abs(b2[0]-a[0]),Math.abs(b2[1]-a[1]))|0;for(let i=0;i<=n;i++){const q=n?i/n:0;P(col,a[0]+(b2[0]-a[0])*q,a[1]+(b2[1]-a[1])*q)}};
 const H=(x,y)=>{let n=(x*374761393+y*668265263)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
 const b=fr%2,SW=[-2,0,2,0][fr],SW2=[2,0,-2,0][fr],LF=[0,1,0,1][fr];
 const leg=(x,top,len,w,col,dx,lift,near)=>{const bot=top+len-lift,h1=Math.ceil(len*.5);P(col,x+dx*.5,top,w,h1);P(col,x+dx,top+h1-1,w-1,bot-top-h1+1);
  if(near)P(s.l,x+dx*.5,top+1,1,Math.ceil(len*.4));P(near?(s.be||s.l):s.dd,x+dx-1,bot-2,w+1,2);P(s.dd,x+dx-1,bot-1,1,1);P(s.dd,x+dx+w-1,bot-1,1,1)};
 const saddle=(x,y,w)=>{P(s.blk,x-1,y,w+2,4);P(s.blk2,x-1,y+4,w+2,1);for(let i=0;i<w+2;i+=2)P(s.blk2,x-1+i,y+5,1,1);P('#5a3418',x+1,y-2,w-2,2);P('#8a5428',x+1,y-2,w-2,1);P('#c8a040',x+w-3,y-4,2,2);P('#5a3418',x+2,y+4,2,7);P('#c8a040',x+2,y+9,2,1)};
 const wing=(far)=>{const f=[0,1,2,1][wf],big=s.big?1.32:1.08,ox=far?5:0,oy=far?-2:0,r1=[15+ox,16+b+oy],r2=[27+ox,15+b+oy];
  const TP=[[14,-9],[0,2],[3,20],[0,2]][f],tip=[r2[0]+(TP[0]-r2[0])*big,r2[1]+(TP[1]-r2[1])*big],t2=[tip[0]-6,tip[1]+(f===2?2:9)],t3=[r1[0]-8,r1[1]+(f===2?7:3)];
  const C1=far?s.dd:s.w;T(r2,tip,t2,C1);T(r2,t2,t3,C1);T(r2,t3,r1,C1);
  if(!far){const sh=(p,k2)=>[r2[0]+(p[0]-r2[0])*k2,r2[1]+(p[1]-r2[1])*k2];T(r2,sh(tip,.86),sh(t2,.9),s.w2);T(r2,sh(t2,.9),sh(t3,.86),s.w2);T(r2,sh(tip,.5),sh(t2,.55),s.w3);
   for(const tp of[tip,t2,t3])L(r2,tp,s.dd);P(s.hr,tip[0],tip[1]);P(s.hr,tip[0]+1,tip[1]);P(s.hr,r2[0],r2[1]-1,2,1)}else for(const tp of[tip,t2,t3])L(r2,tp,s.dd)};
 if(s.t==='q'){
  const tw=Math.sin(fr*1.6)*1.5;E(8,14+b+tw*.3,4,3,s.b);E(5,11+b+tw*.5,3,3,s.b);E(3,8+b+tw,2,2,s.l);P(s.l,2,6+b+tw,2,2);P(s.d,6,16+b,4,1);
  leg(13,24+b,10-b,4,s.d,SW2,LF,0);leg(29,24+b,10-b,4,s.d,SW,1-LF,0);
  E(21,20+b,12,6,s.b);E(21,24+b,9,2,s.be);
  for(let x=10;x<33;x++)for(let y=14;y<26;y++)if(H(x,y)<.12)P(s.d,x,y+b);
  if(s.stripe)for(const sx of[12,16,26,30])P(s.d,sx,15+b,2,3);
  P(s.l,11,15+b,20,1);
  E(32,18+b,5,6,s.b);E(34,22+b,3,3,s.be);P(s.be,35,25+b,2,1);P(s.be,33,25+b,1,1);
  for(let i=0;i<5;i++)T([27+i*2,14+b],[29+i*2,14+b],[27.5+i*2,9+b+i*.6],s.mane);
  E(39,13+b,5,4,s.b);P(s.b,42,13+b,6,3);P(s.be,42,16+b,5,1);P(s.be,38,15+b,4,2);P(s.dd,47,13+b,2,1);P('#ffffff',43,16+b,1,1);
  if(k==='wolf')P('#ff9a9a',39,10+b,4,3);P(s.eye,40,11+b,2,1);P('#ffffff',40,11+b,1,1);P(s.dd,39,10+b,3,1);
  T([35,10+b],[38,10+b],[35.5,4+b],s.d);T([36,9+b],[37.5,9+b],[36,6+b],s.ear);T([38,10+b],[41,10+b],[39,4+b],s.b);T([39,9+b],[40.5,9+b],[39.5,6+b],s.ear);
  L([44,15+b],[30,14+b],'#3a2210');P('#c8a040',44,15+b,1,1);
  saddle(16,15+b,10);
  leg(16,24+b,10-b,4,s.b,SW,1-LF,1);leg(32,24+b,10-b,4,s.b,SW2,LF,1);
  if(s.acc){P(s.acc,31,18+b,6,2);P(s.acc,32,20+b,2,4);P(s.acc,34,20+b,1,3);P('#f0d060',33,19+b,2,2);P('#fff6b0',33,19+b,1,1)}
 }else if(s.t==='bear'){
  E(6,17+b,2,2,s.b);
  leg(11,26+b,8-b,6,s.d,SW2,LF,0);leg(29,26+b,8-b,6,s.d,SW,1-LF,0);
  E(20,20+b,14,8,s.b);E(20,25+b,11,3,s.be);P(s.l,9,13+b,20,1);
  for(let x=7;x<34;x++)for(let y=19;y<28;y++)if(H(x,y)<.1)P(s.d,x,y+b);
  for(const[ix,iy,h]of[[27,12,5],[30,13,4],[24,13,3]]){T([ix,iy+b],[ix+2,iy+b],[ix+1,iy-h+b],'#8ad8ff');P('#e8faff',ix+1,iy-h+2+b,1,h-2)}
  E(37,15+b,6,5,s.b);E(42,17+b,3,2,s.l);P('#1a1a2a',44,16+b,2,1);P(s.d,41,19+b,3,1);P(s.eye,38,13+b,2,1);P('#ffffff',38,13+b,1,1);
  E(34,10+b,2,2,s.b);E(39,10+b,2,2,s.b);P('#e0a8b8',34,10+b,1,1);P('#e0a8b8',39,10+b,1,1);
  L([43,18+b],[30,13+b],'#3a4a6a');
  saddle(14,11+b,11);
  leg(14,26+b,8-b,6,s.b,SW,1-LF,1);leg(32,26+b,8-b,6,s.b,SW2,LF,1);
  P(s.acc,31,19+b,6,2);P('#e8faff',33,21+b,2,2);P('#ffffff',33,21+b,1,1)
 }else{
  wing(1);
  for(let i=0;i<12;i++){const r=Math.max(1,3.2-i/4),ty=21+b-(i>5?(i-5)*1.2:0)+Math.sin(i*.6+fr*1.5)*.8;E(12-i,ty,Math.ceil(r),Math.ceil(r*.8),s.b);if(i%3===1)P(s.sp,12-i,ty-Math.ceil(r*.8)-1,1,1)}
  T([-1,10+b],[3,12+b],[-3,7+b],s.sp);T([-1,11+b],[2,13+b],[-2,14+b],s.sp);
  if(s.legs===4)leg(14,24+b,10-b,5,s.d,SW2,LF,0);leg(s.legs===4?28:17,24+b,10-b,5,s.d,s.legs===4?SW:SW2,1-LF,0);
  E(21,20+b,11,6,s.b);
  for(let x=11;x<32;x++)for(let y=14;y<23;y++)if((x+y*2)%5===0&&(x+y)%2===0)P(s.d,x,y+b);
  E(22,24+b,9,3,s.be);for(let x=15;x<30;x+=3)P(s.be2,x,23+b,1,4);
  for(let x=12;x<31;x+=3)T([x,15+b],[x+2,15+b],[x+.5,12+b],s.sp);
  E(32,15+b,4,6,s.b);E(33,18+b,2,4,s.be);for(let y=13;y<22;y+=2)P(s.be2,32,y+b,2,1);T([29,11+b],[31,11+b],[29.5,8+b],s.sp);
  E(38,9+b,5,4,s.b);P(s.b,41,9+b,7,3);P(s.l,40,7+b,6,1);P(s.be,41,12+b,6,1);P('#ffffff',43,12+b,1,1);P('#ffffff',46,12+b,1,1);P(s.dd,47,9+b,1,1);
  P(s.eye,39,8+b,2,1);P('#ffffff',39,8+b,1,1);P(s.dd,38,7+b,4,1);
  L([36,6+b],[33,2+b],s.hr);L([37,6+b],[34,2+b],s.hr);P(s.hr,32,1+b,2,1);L([39,6+b],[38,3+b],s.hr);
  if(k==='drake'){P('#c8a040',37,5+b,5,1);P('#f0d060',38,5+b,2,1)}else{for(let i=0;i<4;i++)T([33+i,6+b],[34+i,6+b],[31+i,2+b-i*.3],s.w2)}
  L([44,12+b],[29,14+b],'#3a1a10');
  saddle(15,13+b,10);
  if(s.legs===4)leg(17,24+b,10-b,5,s.b,SW,1-LF,1);leg(s.legs===4?31:21,24+b,10-b,5,s.b,s.legs===4?SW2:SW,LF,1);
  wing(0)}
 shadeOutline(c);if(flip){const[f2,fg]=mk(MW,MH);fg.translate(MW,0);fg.scale(-1,1);fg.drawImage(c,0,0);c=f2}MCV.set(key,c);if(MCV.size>500)MCV.clear();return c}
function mountFx(s,x,y,dir){const r=Math.random,dt=RT.dt||.016,dx=dir==='r'?1:dir==='l'?-1:0,hx=x+dx*20*SC,hy=y-(dx?22:16)*SC,E2=o=>pts.push(Object.assign({x:hx,y:hy,vx:0,vy:-10,l:.8,m:.8,s:2,c:'#fff'},o));
 if(s.fx==='ember'&&r()<dt*14)E2({c:r()<.5?'#ff7a2a':'#ffd060',vx:dx*R(10,30),vy:-R(10,30),l:.6,m:.6});
 if(s.fx==='frost'&&r()<dt*10)E2({y:hy+8,c:r()<.5?'#e8faff':'#9ad8ff',vx:dx*R(15,30),vy:-R(0,8),l:.7,m:.7});
 if(s.fx==='arcane'&&r()<dt*10)E2({x:x+R(-30,30),y:y-R(10,50),c:r()<.5?'#7affea':'#f0a0ff',vy:-14,l:1,m:1});
 if(s.fx==='shadow'&&r()<dt*12)E2({x:x+R(-26,26),y:y-R(0,8),c:'rgba(40,26,70,.75)',vy:-12,s:4,l:1.1,m:1.1});
 if(s.fx==='sand'&&RT.moving&&r()<dt*16)E2({x:x-dx*R(10,24),y:y-R(0,4),c:'rgba(220,180,120,.7)',vx:-dx*R(10,25),vy:-R(4,14),s:3,l:.6,m:.6})}


