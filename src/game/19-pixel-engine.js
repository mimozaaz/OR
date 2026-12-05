// ================= PIXEL ART ENGINE =================
const PX=2;
const mkC=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const pk=(r,g,b)=>((255<<24)|(cl(b|0,0,255)<<16)|(cl(g|0,0,255)<<8)|cl(r|0,0,255))>>>0;
const pkA=a=>pk(a[0],a[1],a[2]);
const lerp3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const sc3=(a,f)=>[a[0]*f,a[1]*f,a[2]*f];
const h2=(x,y)=>{let n=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263))|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
function vn(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),a=h2(xi,yi),b=h2(xi+1,yi),c=h2(xi,yi+1),d=h2(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
const fbm=(x,y)=>vn(x,y)*.55+vn(x*2.03+17,y*2.03+5)*.3+vn(x*4.1+3,y*4.1+11)*.15;
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);
const pl=(a,v,x,y)=>a[cl(v+(BAYER[(y&3)*4+(x&3)]-.5)*.25,0,.999)*a.length|0];
const pal5=h=>{const b=rgb(h);return[sc3(b,.38),sc3(b,.6),sc3(b,.82),b,lerp3(b,[255,250,210],.3)]};
const GTH=[
 {base:'cobble',alt:'grass',gr:['#3d6b2e','#4a7d36','#5a9142','#6aa54c'],st:['#6a6560','#7a7570','#8a847d','#9c958c'],mort:'#45403b'},
 {base:'grass',alt:'dirt',water:1,gr:['#4a8a34','#58a03e','#68b448','#7cc656']},
 {base:'grass',alt:'dirt',water:1,gr:['#2c5a2a','#356a30','#3f7a38','#4b8c42']},
 {base:'sand',alt:'crack',water:1,sa:['#b89a64','#c8aa72','#d6b880','#e4c890']},
 {base:'cave',alt:'rubble',water:1,ca:['#2a2e3e','#333849','#3d4355','#484f63'],wc:['#08121e','#0e2236','#1e4a6a','#5aa0c8']},
 {base:'tiles',alt:'carpet',ti:['#4a4650','#55505b','#605a66','#6c6573']},
 {base:'basalt',alt:'ash',lava:1,ba:['#160f0d','#1e1411','#271a16','#30201b']},
];
GTH.forEach(t=>{for(const k of['gr','st','sa','ca','ti','ba','wc'])if(t[k])t[k]=t[k].map(rgb);if(t.mort)t.mort=rgb(t.mort)});
const cvT=t=>{for(const k of['gr','st','sa','ca','ti','ba','wc','sn','ic','cl'])if(t[k])t[k]=t[k].map(rgb);return t};
GTH.push(cvT({base:'sand',alt:'dirt',water:1,sea:1,sa:['#c8aa72','#d4b680','#dfc28c','#ead09c']}),cvT({base:'snow',alt:'ice',water:1,sn:['#c4d0de','#d4dee8','#e2eaf2','#f2f6fb'],ic:['#9ac8dc','#aed6e6','#c2e2f0']}),cvT({base:'grass',alt:'dirt',gr:['#33402f','#3b4a36','#44553e','#4e6046']}),cvT({base:'cloud',alt:'tiles',cl:['#cfd4ec','#dde1f4','#e9ecfa','#f8f9ff'],ti:['#b8b0d0','#c4bcdc','#d0c8e6','#dcd6f0']}),cvT({base:'basalt',alt:'ash',lava:1,lvc:1,ba:['#160f1e','#1d1428','#251a32','#2e203e']}));
const WATER=['#0c2630','#123a44','#1c525a','#3f8c8a'].map(rgb),FOAM=rgb('#b0d8cc'),DIRT=['#6a5034','#7a5e3e','#8a6c48','#9a7a52'].map(rgb),CRACK=['#9a8058','#aa8e62','#b89a6c'].map(rgb),RUB=['#282b35','#313542','#3b404e'].map(rgb),CARP=['#3a0e12','#4c1216','#5e161c'].map(rgb),ASH=['#262220','#2f2b29','#393532'].map(rgb);
function voro(x,y,cs){const gx=Math.floor(x/cs),gy=Math.floor(y/cs);let d1=1e9,d2=1e9,id=0,qx=0,qy=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const a=gx+i,b=gy+j,px=(a+.15+h2(a,b)*.7)*cs,py=(b+.15+h2(b+99,a)*.7)*cs,d=Math.hypot(x-px,y-py);if(d<d1){d2=d1;d1=d;id=a*7919+b;qx=px;qy=py}else if(d<d2)d2=d}return[d1,d2,id,qx,qy]}
function pixCol(th,t,x,y,at){const n=fbm(x*.09,y*.09)*.7+h2(x,y)*.3;let c;
 if(t===2){let nr=0;for(let r=1;r<=3&&!nr;r++)if(at(x-r,y)<2||at(x+r,y)<2||at(x,y-r)<2||at(x,y+r)<2)nr=r;const W=th.wc||WATER;c=nr===1?FOAM:nr===2?W[3]:nr===3?W[2]:(Math.sin(x*.45+Math.sin(y*.25)*2.5)>.94&&y%4===0)?W[2]:pl(W.slice(0,2),fbm(x*.05,y*.05),x,y);return pkA(c)}
 if(t===3){if(at(x-1,y)!==3||at(x+1,y)!==3||at(x,y-1)!==3||at(x,y+1)!==3)return pk(40,14,8);const v=fbm(x*.12,y*.12);return pkA(th.lvc?(v>.62?[235,200,255]:v>.46?[170,90,255]:[100,30,180]):(v>.62?[255,210,96]:v>.46?[255,138,32]:[196,58,22]))}
 const k=t===0?th.base:th.alt,e=at(x-1,y)!==t||at(x+1,y)!==t||at(x,y-1)!==t||at(x,y+1)!==t;
 switch(k){
 case'grass':{if(e)return pkA(sc3(th.gr[0],.7));let v=n*.85+.05;if(h2(x*7+1,y*3)>.92)v+=.35;if(h2(x*5,y*11+3)>.985)return pkA(th.gr[3]);c=pl(th.gr,v,x,y);break}
 case'cobble':{const[d1,d2,id,qx,qy]=voro(x,y,6);if(d2-d1<1.15)return pkA(th.mort);c=pl(th.st,h2(id,1)*.55+.2+((x-qx)*-.5+(y-qy)*-.6)/4*.35,x,y);break}
 case'dirt':c=h2(x*3,y*7)>.975?DIRT[3]:pl(DIRT,n,x,y);break;
 case'sand':c=pl(th.sa,fbm(x*.025,y*.05)*.7+h2(x,y)*.3,x,y);break;
 case'crack':c=Math.abs(fbm(x*.07,y*.07)-.5)<.015?[50,38,24]:pl(CRACK,n,x,y);break;
 case'cave':c=Math.abs(fbm(x*.05,y*.05)-.5)<.01?[12,13,18]:pl(th.ca,n,x,y);break;
 case'rubble':c=h2(x*3,y*5)>.95?RUB[2]:pl(RUB,n,x,y);break;
 case'tiles':{if(x%12===0||y%12===0)return pk(20,18,22);c=pl(th.ti,h2(x/12|0,y/12|0)*.6+n*.3,x,y);if(fbm(x*.04,y*.04)>.68)c=lerp3(c,[38,60,32],.5);if(Math.abs(fbm(x*.09,y*.09)-.5)<.01)c=sc3(c,.6);break}
 case'carpet':c=e?[130,100,40]:pl(CARP,n,x,y);break;
 case'basalt':c=Math.abs(fbm(x*.06,y*.06)-.5)<.012?[110,34,16]:pl(th.ba,n,x,y);break;
 case'ash':c=pl(ASH,n,x,y);break;
 case'snow':c=h2(x*3,y*5)>.985?[255,255,255]:pl(th.sn,fbm(x*.03,y*.03)*.6+h2(x,y)*.4,x,y);break;
 case'ice':c=Math.abs(fbm(x*.08,y*.08)-.5)<.012?[120,170,200]:pl(th.ic,n,x,y);break;
 case'cloud':c=pl(th.cl,fbm(x*.02,y*.025)*.75+h2(x,y)*.25,x,y);break;
 default:c=[60,60,60]}
 return pkA(c)}
function genGround(i){const M=MAPS[i],th=GTH[i],N=M.sz/PX|0,c=mkC(N,N),g=c.getContext('2d'),im=g.createImageData(N,N),D=new Uint32Array(im.data.buffer),T=new Uint8Array(N*N),s=i*131+7,r=rng(s),ponds=[];
 if((th.water||th.lava)&&M.sz>=1000)for(let k=0;k<(th.lava?4:2);k++)for(let t=0;t<40;t++){const x=180+r()*(M.sz-360),y=180+r()*(M.sz-360);if(Math.abs(y-700)<200||M.portals.some(p=>Math.hypot(p.x-x,p.y-y)<260))continue;ponds.push([x/PX,y/PX,(th.lava?40:55)+r()*35]);break}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const wx=x*PX,wy=y*PX;let t=0;
  if(M.town){const e=Math.min(wx,wy,M.sz-wx,M.sz-wy);if(e<80+fbm(x*.05,y*.05)*90||fbm(x*.025+s,y*.025)>.7)t=1}
  else{const w=24+fbm(x*.04,y*.04)*20,pyc=i===5?700:700+Math.sin(wx*.004+s)*150+(fbm(x*.01+s,3)-.5)*160;if(Math.abs(wy-pyc)<(i===5?40:w))t=1;else if(i%2===0&&i!==6){const pxc=700+Math.sin(wy*.005+s)*160;if(Math.abs(wx-pxc)<w*.8)t=1}
   for(const[px,py,pr]of ponds)if(Math.hypot(x-px,y-py)/pr+(fbm(x*.06,y*.06)-.5)*.6<1)t=th.lava?3:2;
   if(th.sea&&wy<300+fbm(x*.01,3)*160)t=M.portals.some(p=>p.y<500&&Math.abs(p.x-wx)<34)?1:2; // ทะเล: เว้นสะพานไปประตูที่อยู่ฝั่งทะเล
   if(th.lava&&!t){const ry=320+Math.sin(wx*.006)*60+(fbm(x*.02,7)-.5)*80;if(Math.abs(wy-ry)<12+fbm(x*.05,1)*10&&M.portals.every(p=>Math.abs(p.x-wx)>140))t=3}}
  T[y*N+x]=t}
 const at=(x,y)=>T[cl(y,0,N-1)*N+cl(x,0,N-1)];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)D[y*N+x]=pixCol(th,T[y*N+x],x,y,at);
 g.putImageData(im,0,0);const sp=[];for(let k=0;k<8000&&sp.length<240;k++){const x=RI(0,N-1),y=RI(0,N-1),t=T[y*N+x];if(t>=2)sp.push([x,y,t,Math.random()*6])}
 return{c,T,N,sp}}
const GND=i=>(RT.gc=RT.gc||{})[i]||(RT.gc[i]=genGround(i));
function blocked(x,y){const g=RT.gnd;if(g){const t=g.T[cl(y/PX|0,0,g.N-1)*g.N+cl(x/PX|0,0,g.N-1)];if(t>=2)return true}for(const r of RT.solid)if(x>r[0]&&x<r[2]&&y>r[1]&&y<r[3])return true;return false}
function addOutline(c,col){const g=c.getContext('2d'),w=c.width,h=c.height,im=g.getImageData(0,0,w,h),d=im.data,o=new Uint8ClampedArray(d),C=rgb(col);for(let q=0;q<w*h;q++){if(o[q*4+3])continue;const x=q%w;if((x>0&&o[q*4-1])||(x<w-1&&o[q*4+7])||(q>=w&&o[(q-w)*4+3])||(q+w<w*h&&o[(q+w)*4+3])){d[q*4]=C[0];d[q*4+1]=C[1];d[q*4+2]=C[2];d[q*4+3]=255}}g.putImageData(im,0,0)}
function blobSpr(w,h,parts,P,o={}){const c=mkC(w,h),g=c.getContext('2d'),im=g.createImageData(w,h),D=new Uint32Array(im.data.buffer),S=new Float32Array(w*h).fill(-9);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let b=-9;for(const q of parts){const dx=(x+.5-q.x)/q.r,dy=(y+.5-q.y)/(q.ry||q.r),qq=dx*dx+dy*dy;if(qq<1){const l=-dx*.45-dy*.65+Math.sqrt(1-qq)*.6;if(l>b)b=l}}S[y*w+x]=b}
 const ol=sc3(P[0],.5);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=S[y*w+x];if(v<-8)continue;if(x===0||y===0||x===w-1||y===h-1||S[y*w+x-1]<-8||S[y*w+x+1]<-8||S[(y-1)*w+x]<-8||S[(y+1)*w+x]<-8){D[y*w+x]=pkA(ol);continue}
  const q=cl(v*.5+.45+(o.tex?(vn(x*.45+o.tex,y*.45)-.5)*.45:0)+(BAYER[(y&3)*4+(x&3)]-.5)*.18,0,.999);D[y*w+x]=pkA(P[q*P.length|0])}
 g.putImageData(im,0,0);return c}
function treeSpr(base,v){const w=40,h=48,c=mkC(w,h),g=c.getContext('2d'),r=rng(v*31+7);
 g.fillStyle='#2e1e12';g.fillRect(17,28,7,17);g.fillStyle='#4a3020';g.fillRect(17,28,3,17);g.fillStyle='#24160c';g.fillRect(15,44,11,2);
 const ps=[{x:20,y:18,r:12},{x:11,y:24,r:8.5},{x:29,y:24,r:8.5},{x:20,y:10,r:9},{x:13,y:14,r:7},{x:27,y:14,r:7}].map(q=>({x:q.x+(r()-.5)*3,y:q.y+(r()-.5)*2,r:q.r+(r()-.5)*2}));
 g.drawImage(blobSpr(w,h,ps,pal5(base),{tex:v*7+1}),0,0);addOutline(c,'#0e0c0a');return c}
function houseSpr(roof,ww){const w=Math.round(ww/PX),W2=w+12,H2=66,c=mkC(W2,H2),g=c.getContext('2d'),R=rgb(roof),f=(a,k)=>`rgb(${a[0]*k|0},${a[1]*k|0},${a[2]*k|0})`,P=(x,y,col)=>{g.fillStyle=col;g.fillRect(x,y,1,1)};
 const ox=6,wt=32,wb=H2-2,WD=[104,76,50],ST=[92,90,86];
 for(let y=wt;y<=wb;y++)for(let x=0;x<w;x++){let col;if(y>=wb-4){const sx=x+((y>>1)&1)*3;col=sx%6===0||y===wb-4?f(ST,.5):f(ST,.8+h2(sx/6|0,y>>1)*.25)}else col=f(WD,(x%5===0?.55:.8+h2(x/5|0,y/9|0)*.15)*(y<wt+2?.55:1));P(ox+x,y,col)}
 const dx=ox+(w>>1)-4;for(let y=wb-16;y<wb-4;y++)for(let x=0;x<8;x++)P(dx+x,y,(x===0||x===7||y===wb-16)?f(WD,.35):f([70,46,28],x%3===0?.65:.85));P(dx+6,wb-10,'#c8a040');
 [ox+5,ox+w-13].forEach(wx=>{for(let y=wt+6;y<wt+14;y++)for(let x=0;x<8;x++){const fr=x===0||x===7||y===wt+6||y===wt+13,bar=x===3||x===4||y===wt+9;P(wx+x,y,fr||bar?f(WD,.35):(y<wt+9?'#f0c070':'#d89a48'))}});
 const rt=4,rb=wt+3,cm=ox+w/2;
 for(let y=rt;y<=rb;y++){const t=(y-rt)/(rb-rt),hw=w*.28+(w/2+5-w*.28)*t,row=Math.floor((y-rt)/3),x0=Math.round(cm-hw),x1=Math.round(cm+hw);
  for(let x=x0;x<=x1;x++){let k=.72+h2(Math.floor((x+(row&1)*3)/6),row)*.18;if((y-rt)%3===2)k*=.62;if(x>cm)k*=.86;if(y===rt||y===rb||x===x0||x===x1)k=.38;P(x,y,f(R,k*1.3))}}
 for(let y=0;y<9;y++)for(let x=0;x<5;x++)P(ox+w-12+x,y+1,(x===0||x===4||y===0)?f(ST,.4):f(ST,.75));
 addOutline(c,'#120e0c');return c}
function propSpr(k){const Z={barrel:[12,15],crate:[13,13],fence:[18,12],well:[19,21],bench:[19,9],stall:[32,26],sack:[10,9]}[k],c=mkC(Z[0],Z[1]),g=c.getContext('2d'),F=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 if(k==='barrel'){F(2,1,8,12,'#6a4428');F(2,1,3,12,'#7e5432');F(8,1,2,12,'#4e301c');F(2,3,8,1,'#34343a');F(2,10,8,1,'#34343a');F(3,1,6,1,'#8a6440')}
 if(k==='crate'){F(1,1,10,10,'#7a5634');F(1,1,10,1,'#9a7448');F(1,5,10,1,'#5a3c22');F(1,1,1,10,'#5a3c22');F(10,1,1,10,'#4a301a');for(let i=0;i<8;i++)F(2+i,2+i,1,1,'#5a3c22')}
 if(k==='fence'){F(1,1,3,10,'#4e3622');F(14,1,3,10,'#4e3622');F(1,3,16,2,'#6a4a2c');F(1,7,16,2,'#6a4a2c');F(1,1,3,1,'#7a5836');F(14,1,3,1,'#7a5836')}
 if(k==='well'){F(2,9,14,10,'#5a5650');for(let x=2;x<16;x+=4)F(x,9,1,10,'#42403a');F(2,12,14,1,'#42403a');F(4,10,10,3,'#101418');F(3,2,1,8,'#4e3622');F(14,2,1,8,'#4e3622');F(1,1,16,2,'#3e2420');F(8,3,2,5,'#8a7a5a')}
 if(k==='bench'){F(1,1,16,3,'#6a4a2c');F(1,1,16,1,'#8a6a40');F(2,4,2,3,'#3e2818');F(14,4,2,3,'#3e2818')}
 if(k==='stall'){F(2,8,2,16,'#3e2818');F(28,8,2,16,'#3e2818');for(let x=1;x<31;x++)F(x,2,1,6,(x>>2)&1?'#5e1616':'#b8a882');F(1,7,30,1,'#2a0a0a');F(3,17,26,6,'#5a3e26');F(3,17,26,1,'#7a5a3a')}
 if(k==='sack'){F(1,2,7,6,'#9a8862');F(2,1,5,1,'#7e6c48');F(1,7,7,1,'#6e5c3e');F(3,0,3,2,'#5e4e34')}
 addOutline(c,'#120e0c');return c}
const SC=mkC(320,320),SG=SC.getContext('2d',{willReadFrequently:true});
function pixDraw(s,fn,keep,ps=PX){const w=Math.ceil((60*s+12)*PX/ps),h=Math.ceil((52*s+16)*PX/ps),ox=w>>1,oy=h-Math.ceil(8*PX/ps),main=cx;SG.setTransform(1,0,0,1,0,0);SG.clearRect(0,0,w,h);cx=SG;SG.save();SG.translate(ox,oy);SG.scale(1/ps,1/ps);try{fn()}catch(e){}SG.restore();cx=main;
 const im=SG.getImageData(0,0,w,h),d=im.data,n=w*h,sol=new Uint8Array(n);
 for(let q=0;q<n;q++){const a=d[q*4+3];if(!a)continue;if(a>=200){d[q*4+3]=255;sol[q]=1}else if(a<90)d[q*4+3]=0;else d[q*4+3]=(a-90)/110>BAYER[(((q/w)|0)&3)*4+((q%w)&3)]?255:0}
 for(let q=0;q<n;q++){if(d[q*4+3])continue;const x=q%w;if((x>0&&sol[q-1])||(x<w-1&&sol[q+1])||(q>=w&&sol[q-w])||(q+w<n&&sol[q+w])){d[q*4]=16;d[q*4+1]=12;d[q*4+2]=10;d[q*4+3]=255}}
 if(keep){const c=mkC(w,h);c.getContext('2d').putImageData(im,0,0);return{c,w,h,ax:ox,ay:oy,ps}}SG.putImageData(im,0,0);return{c:SC,w,h,ax:ox,ay:oy,ps}}
function blit(r,x,y){const z=RT.z||1,q=r.ps||PX;cx.drawImage(r.c,0,0,r.w,r.h,Math.round((x-r.ax*q)*z)/z,Math.round((y-r.ay*q)*z)/z,r.w*q,r.h*q)}
const pix=(x,y,s,fn)=>blit(pixDraw(s,fn),x,y);
function pixC(o,x,y,s,key,fn,ps){const f=Math.floor(gt*10),k=f+'|'+key;let pc=o._pc;if(!pc||pc.k!==k){const g0=gt;gt=f/10;const r=pixDraw(s,fn,0,ps);gt=g0;if(!pc||pc.c.width!==r.w||pc.c.height!==r.h)pc=o._pc={c:mkC(r.w,r.h)};const g=pc.c.getContext('2d');g.clearRect(0,0,r.w,r.h);g.drawImage(SC,0,0,r.w,r.h,0,0,r.w,r.h);pc.k=k;pc.w=r.w;pc.h=r.h;pc.ax=r.ax;pc.ay=r.ay;pc.ps=r.ps}blit(pc,x,y)}
const SPR={},ANIM={torch:1,lamp:1,fountain:1,crystal:1};
function sprOf(o){const key=o.k+'|'+(o.c||'')+'|'+(o.v|0)+'|'+(o.w||0)+'|'+Math.round((o.s||1)*10);if(SPR[key])return SPR[key];let c=null;
 switch(o.k){case'tree':c=treeSpr(o.c||'#2e5228',o.v|0);break;case'bush':c=blobSpr(22,16,[{x:7,y:9,r:6},{x:14,y:9,r:6.5},{x:11,y:6,r:5}],pal5('#2c5426'),{tex:3});break;
  case'rock':c=blobSpr(24,17,[{x:11,y:10,r:9,ry:6.5},{x:16,y:11,r:6,ry:5}],pal5('#66625a'));break;
  case'cactus':c=blobSpr(19,28,[{x:9.5,y:14,r:4,ry:12},{x:4,y:13,r:2.5,ry:5},{x:15,y:11,r:2.5,ry:5}],pal5('#2c6236'));break;
  case'house':c=houseSpr(o.c,o.w);break;
  case'barrel':case'crate':case'fence':case'well':case'bench':case'stall':case'sack':c=propSpr(o.k);break}
 return SPR[key]=c?{c,w:c.width,h:c.height,ax:c.width/2,ay:c.height-2}:pixDraw(1.4,()=>drawDeco({...o,x:0,y:0}),1)}
function drawObj(o){if(o.nd)return drawNode(o);if(ANIM[o.k]){pix(o.x,o.y,o.k==='fountain'?2.4:1.2,()=>drawDeco({...o,x:0,y:0}));if(o.k==='torch'||o.k==='lamp'){const f=1+Math.sin(gt*13+o.x)*.12;cx.globalAlpha=.14;el(o.x,o.y-40,30*f,26*f,'#ff9a3a');cx.globalAlpha=1}if(o.k==='crystal'){cx.globalAlpha=.12+.08*Math.sin(gt*2+o.x);el(o.x,o.y-16*o.s,22*o.s,26*o.s,'#8fd8ff');cx.globalAlpha=1}return}const r=sprOf(o);if(o.k==='tree'||o.k==='house'){cx.globalAlpha=.25;el(o.x,o.y,o.k==='house'?o.w*.55:26,o.k==='house'?10:8,'#000');cx.globalAlpha=1}blit(r,o.x,o.y)}
function bakeFlat(){const G=RT.gnd;if(!G||G.baked)return;G.baked=1;const g=G.c.getContext('2d'),F=(x,y,c)=>{g.fillStyle=c;g.fillRect(x,y,1,1)};
 for(const o of RT.deco){const x=o.x/PX|0,y=o.y/PX|0;if(o.k==='flower'){const c=o.c;F(x,y,'#c8b070');F(x-1,y,c);F(x+1,y,c);F(x,y-1,c);F(x,y+1,c);F(x+3,y+2,c);F(x+3,y+1,'#c8b070')}else if(o.k==='tuft'){const c=G.T[y*G.N+x]===0&&GTH[P.map].gr?pkA2(sc3(GTH[P.map].gr[0],.8)):'#2a2018';F(x,y,c);F(x,y-1,c);F(x-1,y-1,c);F(x+1,y-2,c);F(x+2,y,c)}else if(o.k==='bone'){F(x,y,'#d8d0b8');F(x+1,y,'#d8d0b8');F(x+2,y-1,'#d8d0b8');F(x-1,y-1,'#eae2cc');F(x+3,y-1,'#eae2cc')}}}
const pkA2=a=>`rgb(${a[0]|0},${a[1]|0},${a[2]|0})`;


