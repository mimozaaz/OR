// ===== distinct weapon shapes (hand at X, top+13) =====
const WALIAS={sword:'sw_long',spear:'sp_spear',bow:'bw_long',mace:'mc_mace',dagger:'dg_dagger',katar:'kt_katar',axe:'ax_axe',hammer:'ax_hammer',pick:'ax_pick'};
const DRAWW={
 // --- swords (guard at gy=top+8) ---
 sw_long:(P,X,t,o,B)=>{const g=t+8;P(B,X,g-14,2,14);P('#ffffff',X,g-14,1,13);P(o.orb,X-2,g,6,1);P(o.wood,X,g+1,2,4);P(o.orb,X,g+5,2,1)},
 sw_great:(P,X,t,o,B)=>{const g=t+8;P(B,X-1,g-16,4,16);P(B,X,g-17,2,1);P('#ffffff',X-1,g-16,1,15);P(o.orb2||'#5a5e6e',X+1,g-14,1,12);P(o.orb,X-4,g,10,2);P(o.orb,X-4,g-1,1,1);P(o.orb,X+5,g-1,1,1);P(o.wood,X,g+2,2,4);P(o.orb,X-1,g+6,4,1)},
 sw_katana:(P,X,t,o,B)=>{const g=t+8;for(let i=0;i<16;i++){const dx=Math.round((i*i)/90);P(B,X+dx,g-1-i,1,1);P('#ffffff',X+dx+1,g-1-i,1,1)}P(o.orb,X-1,g,4,1);P(o.orb,X,g+1,2,1);for(let i=0;i<5;i++)P(i%2?o.wood:'#ffffff',X,g+2+i,2,1)},
 sw_flame:(P,X,t,o,B)=>{const g=t+8;for(let i=0;i<15;i++){const dx=Math.round(Math.sin(i*.9)*1.2);P(B,X+dx,g-1-i,2,1);P(i%3?o.orb:'#ffe080',X+dx+(i%2?2:-1),g-1-i,1,1)}P('#2a1a1a',X-2,g,6,1);P(o.orb,X-3,g-1,1,2);P(o.orb,X+4,g-1,1,2);P(o.wood,X,g+1,2,4)},
 sw_rapier:(P,X,t,o,B)=>{const g=t+8;P(B,X,g-17,1,17);P('#ffffff',X,g-17,1,4);P(o.orb,X-2,g-1,5,1);P(o.orb,X-2,g,1,3);P(o.orb,X+2,g,1,3);P(o.orb,X-2,g+3,5,1);P(o.wood,X,g+1,1,4)},
 sw_crystal:(P,X,t,o,B)=>{const g=t+8,W=[1,2,3,3,2,2,2,2,3,3,2,2,1,1];W.forEach((w,i)=>P(i%4<2?B:o.orb,X+1-Math.floor(w/2),g-1-(13-i),w,1));P('#ffffff',X,g-12,1,3);P(o.orb,X-2,g,6,1);P(o.wood,X,g+1,2,4);P(B,X,g+5,2,1)},
 sw_bone:(P,X,t,o,B)=>{const g=t+8;P('#ece4d0',X,g-14,2,14);for(let i=1;i<14;i+=3)P('#ece4d0',X+2,g-i-1,1,1);P('#a89c80',X+1,g-13,1,12);P('#2a1a1a',X-2,g,6,1);P(o.orb,X-2,g-1,1,1);P(o.orb,X+3,g-1,1,1);P('#ece4d0',X,g+1,2,4)},
 sw_cutlass:(P,X,t,o,B)=>{const g=t+8;for(let i=0;i<12;i++){const dx=Math.round((i*i)/60);P(B,X+dx,g-1-i,2+(i<8?1:0),1)}P('#ffffff',X,g-8,1,7);P(o.orb,X-1,g,4,1);P(o.orb,X+3,g,1,5);P(o.orb,X,g+5,3,1);P(o.wood,X,g+1,2,4)},
 sw_cleaver:(P,X,t,o,B)=>{const g=t+8;P(B,X-1,g-9,5,9);P('#ffffff',X-1,g-9,5,1);P('#2a2a34',X+2,g-7,1,1);P(o.orb2||'#7a7e8e',X-1,g-1,5,1);P(o.wood,X,g,2,6)},
 // --- spears (pole to ground) ---
 sp_spear:(P,X,t,o,B)=>{P(o.wood,X,t-6,1,29-t);P(B,X-1,t-8,3,2);P(B,X,t-10,1,2);P(o.orb,X-1,t-6,3,1);P(o.orb,X,t-5,1,2)},
 sp_halberd:(P,X,t,o,B)=>{P(o.wood,X,t-8,1,31-t);P(B,X,t-12,1,4);P(B,X+1,t-7,3,5);P(B,X+4,t-8,1,7);P('#ffffff',X+3,t-7,1,5);P(B,X-2,t-6,2,1);P(B,X-3,t-7,1,1);P(o.orb,X-1,t-2,3,1)},
 sp_glaive:(P,X,t,o,B)=>{P(o.wood,X,t-4,1,27-t);for(let i=0;i<10;i++){const dx=Math.floor(i*i/22);P(B,X+dx,t-5-i,2,1)}P('#ffffff',X+2,t-12,1,4);P(o.orb,X-1,t-4,3,2)},
 sp_lance:(P,X,t,o,B)=>{P(o.wood,X,t+2,1,21-t);for(let i=0;i<12;i++){const w=1+Math.floor(i/3);P(i%4===0?o.orb:B,X-Math.floor(w/2),t-10+i,w,1)}P(o.orb,X-3,t+2,7,2);P('#ffffff',X,t-10,1,4)},
 sp_dragon:(P,X,t,o,B)=>{P(o.wood,X,t-4,1,27-t);P(B,X-1,t-10,3,4);P(B,X,t-12,1,2);P(o.orb,X-2,t-6,5,3);P(o.orb,X+3,t-5,1,1);P('#ffe060',X+1,t-5);P(o.orb,X-3,t-5,1,2);for(let i=0;i<4;i++)P(o.orb,X+(i%2?1:-1),t-2+i*3)},
 sp_trident:(P,X,t,o,B)=>{P(o.wood,X,t-3,1,26-t);P(o.orb,X-2,t-6,1,4);P(o.orb,X,t-8,1,6);P(o.orb,X+2,t-6,1,4);P(o.orb,X-2,t-2,5,1)},
 // --- bows ---
 bw_long:(P,X,t,o)=>{for(let i=0;i<23;i++){const dx=Math.round(3.4*Math.sin(Math.PI*i/22));P(o.wood,X+dx,t-6+i);if(i%5===2)P(o.orb,X+dx,t-6+i)}P('#e8e8e8',X,t-6,1,23);P(o.orb,X+3,t+3,1,4)},
 bw_recurve:(P,X,t,o)=>{for(let i=0;i<21;i++){const q=i/20,dx=Math.round(3.6*Math.sin(Math.PI*q)-(q<.12||q>.88?1.6:0));P(o.wood,X+dx,t-5+i);P(o.orb,X+dx+1,t-5+i)}P(o.orb,X-1,t-6,1,2);P(o.orb,X-1,t+15,1,2);P('#e8e8e8',X,t-5,1,21);P('#ffffff',X+4,t+4,1,3)},
 bw_cross:(P,X,t,o)=>{P(o.wood,X-4,t+11,9,2);P(o.wood,X-4,t+13,2,3);for(let i=0;i<11;i++){const dy=Math.round(Math.abs(i-5)*.5);P(o.orb,X+4-dy,t+6+i)}P('#e8e8e8',X+1,t+7,1,9);P('#c8ccd8',X-1,t+11,6,1);P('#ffffff',X+5,t+11,1,1)},
 bw_bone:(P,X,t,o)=>{for(let i=0;i<23;i++){const dx=Math.round(3.4*Math.sin(Math.PI*i/22));P(i%3===0?'#a89c80':'#ece4d0',X+dx,t-6+i);if(i%3===0)P('#ece4d0',X+dx+1,t-6+i)}P('#e8e8e8',X,t-6,1,23);P(o.orb,X+3,t+4,1,3);P('#ff4a2a',X+1,t-6)},
 bw_crystal:(P,X,t,o)=>{for(let i=0;i<23;i++){const dx=Math.round(3.4*Math.sin(Math.PI*i/22));P(i%6<3?o.orb:'#e8f8ff',X+dx,t-6+i)}[2,10,18].forEach(i=>{const dx=Math.round(3.4*Math.sin(Math.PI*i/22));P('#ffffff',X+dx-1,t-6+i,3,1);P('#ffffff',X+dx,t-7+i,1,3)});P('#e8f8ff',X,t-6,1,23)},
 bw_dragon:(P,X,t,o)=>{for(let i=0;i<23;i++){const dx=Math.round(3.4*Math.sin(Math.PI*i/22));P(o.wood,X+dx,t-6+i);if(i%4===1)P(o.orb,X+dx+1,t-6+i,2,1)}P(o.orb,X+1,t-8,2,2);P(o.orb,X+1,t+17,2,2);P('#ffe060',X+2,t-8);P('#e8e8e8',X,t-6,1,23)},
 // --- maces ---
 mc_mace:(P,X,t,o,B)=>{P(o.wood,X,t+2,1,15);P(o.orb,X-2,t-3,5,5);P(o.orb,X-3,t-2,1,3);P(o.orb,X+3,t-2,1,3);P(o.orb,X-1,t-5,3,2);P(o.orb,X,t-6);P(o.orb,X-4,t-1);P(o.orb,X+4,t-1);P('#ffffff',X-1,t-2,2,2);P(B,X-2,t+1,5,1)},
 mc_star:(P,X,t,o,B)=>{P(o.wood,X,t+4,1,13);P(o.orb,X,t+3,1,1);for(let i=0;i<4;i++)P('#a8acb8',X+1+i,t+2-i);const cx=X+5,cy=t-4;for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)if(x*x+y*y<=5)P(B,cx+x,cy+y);[[0,-4],[0,4],[-4,0],[4,0],[-3,-3],[3,-3],[-3,3],[3,3]].forEach(([a,b])=>P(o.orb,cx+a,cy+b));P('#ffffff',cx-1,cy-1)},
 mc_scepter:(P,X,t,o,B)=>{P(o.wood,X,t,1,17);P(o.orb,X-1,t-3,3,3);P('#ffffff',X,t-2);P(B,X-4,t-4,3,1);P(B,X-5,t-5,2,1);P(B,X-3,t-3,2,1);P(B,X+2,t-4,3,1);P(B,X+4,t-5,2,1);P(B,X+2,t-3,2,1);P(o.orb,X,t-5,1,2);P(o.orb,X-1,t+1,3,1)},
 mc_maul:(P,X,t,o,B)=>{P(o.wood,X,t+1,1,18);P(B,X-4,t-5,9,6);P(o.orb,X-4,t-3,9,2);P('#ffffff',X-3,t-5,3,1);P(o.orb,X-1,t+2,3,1)},
 mc_bell:(P,X,t,o,B)=>{P(o.wood,X,t+1,1,16);P(B,X-1,t-5,3,1);P(B,X-2,t-4,5,3);P(B,X-3,t-1,7,2);P(o.orb,X,t+1,1,1);P('#ffffff',X-1,t-4,1,2);P(o.orb,X-1,t-6,3,1)},
 // --- daggers (twin) ---
 dg_dagger:(P,X,t,o,B,side,cx)=>{const dg=x0=>{P(o.wood,x0,t+11,1,2);P(o.orb,x0-1,t+13,3,1);P(B,x0,t+14,2,6);P('#ffffff',x0,t+14,1,5);P(B,x0+1,t+20)};dg(X-1);if(!side)dg(cx-8)},
 dg_kunai:(P,X,t,o,B,side,cx)=>{const k=x0=>{P(o.orb,x0-1,t+9,3,1);P(o.orb,x0-1,t+11,3,1);P(o.orb,x0-1,t+10,1,1);P(o.orb,x0+1,t+10,1,1);P(o.wood,x0,t+12,1,2);P(B,x0-1,t+14,3,3);P(B,x0,t+17,1,3);P('#ffffff',x0,t+14,1,3)};k(X-1);if(!side)k(cx-8)},
 dg_karambit:(P,X,t,o,B,side,cx)=>{const k=(x0,d)=>{P(o.orb,x0,t+10,2,2);P(o.wood,x0,t+12,2,2);for(let i=0;i<6;i++){const dx=Math.round(i*i/10)*d;P(B,x0+dx,t+14+i,2,1)}P('#ffffff',x0,t+14,1,3)};k(X-1,1);if(!side)k(cx-8,-1)},
 dg_sai:(P,X,t,o,B,side,cx)=>{const s=x0=>{P(o.wood,x0,t+11,1,3);P(o.orb,x0-2,t+14,5,1);P(o.orb,x0-2,t+15,1,2);P(o.orb,x0+2,t+15,1,2);P(B,x0,t+15,1,7);P('#ffffff',x0,t+15,1,3)};s(X-1);if(!side)s(cx-8)},
 // --- katars ---
 kt_katar:(P,X,t,o,B,side,cx)=>{P(B,X,t+1,2,11);P('#ffffff',X,t+1,1,9);P(B,X+2,t+3,1,7);P(o.orb,X-1,t+12,4,2);if(!side){P(B,cx-8,t+3,2,10);P('#ffffff',cx-8,t+3,1,8);P(o.orb,cx-9,t+13,4,2)}},
 kt_claw:(P,X,t,o,B,side,cx)=>{const c=(x0,d)=>{P(o.orb,x0-1,t+12,5,2);for(let k=0;k<3;k++)for(let i=0;i<8;i++)P(i<2?B:'#ffffff',x0-1+k*2+Math.round(i*i/20)*d,t+11-i,1,1)};c(X,1);if(!side)c(cx-9,-1)},
 kt_jamadhar:(P,X,t,o,B,side,cx)=>{const j=x0=>{P(o.orb,x0-2,t+12,6,2);for(let i=0;i<10;i++){const w=Math.max(1,4-Math.floor(i/3));P(B,x0+1-Math.floor(w/2),t+11-i,w,1)}P('#ffffff',x0,t+5,1,5);P(o.orb,x0,t+9,2,1)};j(X);if(!side)j(cx-8)},
 // --- axes ---
 ax_axe:(P,X,t,o,B)=>{P(o.wood,X,t-3,1,22);P(B,X+1,t-2,4,6);P(B,X+5,t-4,1,10);P(B,X-3,t-1,3,4);P(B,X-4,t-2,1,6);P('#ffffff',X+4,t-3,1,8);P(o.orb,X,t-5,1,2);P(o.orb,X-1,t+1,3,1)},
 ax_battle:(P,X,t,o,B)=>{P(o.wood,X,t-5,1,24);for(let i=0;i<11;i++){const w=Math.round(Math.sin(Math.PI*i/10)*5)+1;P(B,X+1,t-6+i,w,1)}P('#ffffff',X+5,t-4,1,7);P(o.orb,X,t-7,1,2);P(o.orb,X-2,t-2,2,3);P(o.orb,X-1,t+5,3,1)},
 ax_tomahawk:(P,X,t,o,B)=>{P(o.wood,X,t+1,1,16);P(B,X+1,t+1,3,3);P(B,X+4,t,1,5);P('#ffffff',X+3,t+1,1,3);P(o.orb,X-1,t+4,1,4);P('#e04a3a',X-2,t+6,1,3);P('#f0f0f0',X-2,t+9,1,2)},
 ax_hammer:(P,X,t,o,B)=>{P(o.wood,X,t+1,1,18);P(o.orb,X-3,t-4,7,6);P(B,X-3,t-2,7,1);P(B,X-4,t-3,1,4);P(B,X+4,t-3,1,4);P('#ffffff',X-2,t-4,2,1);P(o.orb,X-1,t+2,3,1)},
 ax_pick:(P,X,t,o,B)=>{P(o.wood,X,t-1,1,20);P(B,X-4,t-2,9,2);P(B,X-5,t-1,1,2);P(B,X+5,t-1,1,2);P(B,X-6,t,1,1);P(B,X+6,t,1,1);P('#ffffff',X-3,t-2,6,1)},
 mg_book:(P,X,t,o,B)=>{const y=t+8;P('#5a2a1a',X-2,y,6,4);P('#fff8e0',X-1,y,2,3);P('#fff8e0',X+2,y,2,3);P('#c8b890',X+1,y,1,3);P(o.orb,X,y-3,2,2);P('#ffffff',X,y-3)},
 mg_hourglass:(P,X,t,o,B)=>{P(o.wood,X,t+3,1,20);P(o.orb,X-2,t-3,5,1);P(o.orb,X-2,t+3,5,1);P(o.orb,X-2,t-2,1,5);P(o.orb,X+2,t-2,1,5);P('#e8f8ff',X-1,t-2,3,1);P('#e8f8ff',X,t-1,1,3);P('#e8f8ff',X-1,t+2,3,1);P('#f0d060',X-1,t-2,3,1);P('#f0d060',X,t+1,1,1);P('#f0d060',X-1,t+2,3,1)},
 mg_cursed:(P,X,t,o,B)=>{P(o.wood,X,t+1,1,22);P('#ece4d0',X-2,t-2,5,3);P('#ece4d0',X-1,t+1,3,1);P(o.orb,X-1,t-1);P(o.orb,X+1,t-1);P(o.orb,X-1,t-5,3,2);P('#f0d0ff',X,t-6);P(o.orb,X+1,t-7)},
 hs_wing:(P,X,t,o,B)=>{P(o.wood,X,t+2,1,21);P(o.orb,X-1,t-1,3,3);P('#ffffff',X,t);P('#ffffff',X-4,t-2,3,1);P('#ffffff',X-5,t-3,2,1);P('#e8e8f0',X-3,t,2,1);P('#ffffff',X+2,t-2,3,1);P('#ffffff',X+4,t-3,2,1);P('#e8e8f0',X+2,t,2,1)},
 hs_bell:(P,X,t,o,B)=>{P(o.wood,X,t+2,1,21);P(o.orb,X-2,t-4,5,1);P(o.orb,X-2,t-3,1,4);P(o.orb,X+2,t-3,1,4);P(o.orb,X-1,t+1,3,1);P(o.orb,X,t-6,1,2);P('#c8a040',X-3,t-1,1,3);P('#c8a040',X+3,t-1,1,3);P('#f0e0a0',X-3,t+2);P('#f0e0a0',X+3,t+2)},
 hs_sun:(P,X,t,o,B)=>{P(o.wood,X,t+3,1,20);P(o.orb,X-2,t-2,5,5);P('#ffffff',X-1,t-1,2,2);[[0,-4],[0,4],[-4,0],[4,0],[-3,-3],[3,-3],[-3,3],[3,3]].forEach(([a,b])=>P(o.orb,X+a,t+b))},
 hs_lotus:(P,X,t,o,B)=>{P('#4a9a3a',X,t+2,1,21);P('#f0a0c0',X-3,t,1,2);P('#f0a0c0',X+3,t,1,2);P('#f8c0d8',X-2,t-1,1,3);P('#f8c0d8',X+2,t-1,1,3);P('#ffd8e8',X-1,t-2,1,3);P('#ffd8e8',X+1,t-2,1,3);P('#ffffff',X,t-3,1,3);P('#f0c040',X,t,1,1);P('#4a9a3a',X-2,t+2,5,1)},
 kn_fist:(P,X,t,o,B,side,cx)=>{const g=x0=>{P(o.orb,x0,t+11,4,4);P(B,x0,t+11,4,1);P('#ffffff',x0+1,t+12);P(B,x0+4,t+12,1,2)};g(cx+3);if(!side)g(cx-8)},
};
// ---------- procedural characters (auto shade + outline) ----------
const hcache=new Map();
function shadeOutline(c){const x=c.getContext('2d'),W=c.width,H=c.height,id=x.getImageData(0,0,W,H),d=id.data,o=new Uint8ClampedArray(d);
 const A=(X,Y)=>X<0||Y<0||X>=W||Y>=H?0:o[(Y*W+X)*4+3];
 for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const i=(Y*W+X)*4;
  if(o[i+3]){let f=1;if(!A(X+1,Y)||!A(X,Y+1))f=.78;else if(!A(X,Y-1)||!A(X-1,Y))f=1.14;d[i]=Math.min(255,o[i]*f);d[i+1]=Math.min(255,o[i+1]*f);d[i+2]=Math.min(255,o[i+2]*f)}
  else if(A(X+1,Y)||A(X-1,Y)||A(X,Y+1)||A(X,Y-1)){d[i]=26;d[i+1]=20;d[i+2]=16;d[i+3]=255}}
 x.putImageData(id,0,0);return c}
// o: style hood|hair|bald|long ; colors ; dir d|u|r|l ; fr 0..7 walk frame ; mv ; pose {atk,blink,ham}
function human(o,dir,fr,mv,pose={}){
 const key=o.id+dir+fr+(mv?1:0)+(pose.atk?1:0)+(pose.blink?1:0)+(pose.ham|0)+(o.wings?'w'+(pose.wf|0):'');let c=hcache.get(key);if(c)return c;
 const flip=dir==='l';if(flip)dir='r';
 let x;[c,x]=mk(36,33);x.translate(0,6);const cx=17,P=(col,X,Y,w=1,h=1)=>{if(col){x.fillStyle=col;x.fillRect(X,Y,w,h)}};
 const side=dir==='r',back=dir==='u',ph=fr/8*Math.PI*2,s=mv?Math.sin(ph):0;
 const lift=[mv?Math.max(0,Math.round(s*1.6)):0,mv?Math.max(0,Math.round(-s*1.6)):0];
 const by=mv&&Math.abs(Math.cos(ph))>.7?-1:0;const off=Math.round(s*2.2),asw=mv?Math.round(s*1.4):0;
 const headCol=o.style==='hood'?o.hood:o.style==='bald'?o.skin:o.hair;
 const SH=(X,top,hot)=>{const T=o.staffT||'orb',g=hot?'#fff8c0':'#ffe08a';
  if(T==='orb'){P(o.orb,X-1,top,3,3);P(g,X,top+1)}
  else if(T==='moon'){P(o.orb,X-2,top-1,2,1);P(o.orb,X-3,top,1,3);P(o.orb,X-2,top+3,2,1);P(o.orb,X,top-1,1,1);P(o.orb,X,top+3);P(g,X-1,top+1)}
  else if(T==='crystal'){P(o.orb,X-1,top-2,3,5);P(o.orb,X,top-3,1,7);P(g,X,top-1,1,2);P(o.wood,X-2,top+3,5,1)}
  else if(T==='skull'){P('#ece6d6',X-2,top-1,5,4);P('#ece6d6',X-1,top+3,3,1);P('#2a1a1a',X-1,top+1);P('#2a1a1a',X+1,top+1);P(o.orb,X-1,top+1);P(o.orb,X+1,top+1)}
  else if(T==='branch'){P(o.wood,X-2,top,1,3);P(o.wood,X+2,top,1,3);P('#5ab04a',X-3,top-1,2,2);P('#5ab04a',X+2,top-1,2,2);P(o.orb,X,top-1,1,2);P('#7ad05a',X-1,top+1)}
  else if(T==='scythe'){P(o.wood,X,top-2,1,3);P(o.blade||'#d8dce8',X+1,top-3,4,1);P(o.blade||'#d8dce8',X+4,top-2,3,1);P(o.blade||'#d8dce8',X+6,top-1,2,1);P(o.blade||'#d8dce8',X+7,top,1,2);P(o.blade2||'#8a90a8',X+1,top-2,3,1);P(o.blade2||'#8a90a8',X+5,top-1,1,1);P(o.orb,X-1,top,2,2);P(g,X-1,top)}
  else if(T==='trident'){P(o.orb,X-2,top-2,1,4);P(o.orb,X,top-3,1,5);P(o.orb,X+2,top-2,1,4);P(o.orb,X-2,top+2,5,1);P(g,X,top-3)}
  else if(T==='lantern'){P(o.wood,X,top-1,3,1);P(o.wood,X+2,top,1,2);P('#3a2a1a',X+1,top+2,3,4);P(o.orb,X+2,top+3,1,2);P(g,X+2,top+3)}
  else if(T==='umbrella'){P(o.orb,X-1,top-4,3,1);P(o.orb,X-3,top-3,7,1);P(o.orb,X-4,top-2,9,1);P(o.orb2||'#ffffff',X-4,top-2,2,1);P(o.orb2||'#ffffff',X,top-3,1,2);P(o.orb2||'#ffffff',X+3,top-2,2,1);P(o.wood,X,top-1,1,4)}
  else if(T==='feather'){P(o.orb,X,top-4,2,8);P(o.orb,X-1,top-2,1,5);P(o.orb,X+2,top-3,1,5);P(o.orb2||'#ffffff',X+1,top-4,1,8)}
  else if(T==='candy'){P('#f0f0f0',X,top-1,1,4);P('#e03030',X,top+1,1,1);P('#f0f0f0',X+1,top-2,2,1);P('#e03030',X+2,top-2);P('#f0f0f0',X+3,top-1,1,2);P('#e03030',X+3,top)}
  else if(T==='carrot'){P('#f08a2a',X-1,top-2,3,5);P('#f08a2a',X,top+3,1,1);P('#4ab04a',X-1,top-4,1,2);P('#4ab04a',X+1,top-4,1,2)}
  else if(T==='heart'){P(o.orb,X-2,top-1,2,2);P(o.orb,X+1,top-1,2,2);P(o.orb,X-2,top+1,5,1);P(o.orb,X-1,top+2,3,1);P(o.orb,X,top+3);P('#ffffff',X-2,top-1)}
  else if(T==='key'){P(o.orb,X-1,top-3,3,3);P('#2a2a2a',X,top-2);P(o.orb,X+1,top+1,2,1)}
  else if(T==='fish'){P(o.orb,X-1,top-3,3,5);P(o.orb,X-2,top+2,1,1);P(o.orb,X+2,top+2,1,1);P('#2a2a2a',X,top-2)}
  else if(T==='torch'){P('#6a4a2a',X-1,top+1,3,2);P(o.orb,X-1,top-2,3,3);P('#ffd060',X,top-3,1,3)}
  else if(T==='cross'){P(o.orb,X,top-4,1,7);P(o.orb,X-2,top-2,5,1);P('#ffffff',X,top-2)}
  else if(T==='club'){P(o.orb,X-1,top-3,3,7);P(o.orb,X-2,top-2,1,4);P(o.orb,X+2,top-2,1,4);P('#f0e0a0',X,top-2);P('#f0e0a0',X,top+1);P('#f0e0a0',X-2,top);P('#f0e0a0',X+2,top)}
  else if(T==='star'){P(o.orb,X-2,top+1,5,1);P(o.orb,X,top-1,1,5);P(o.orb,X-1,top,3,3);P(g,X,top+1)}};
 if(o.sunhalo){const hc=cx-.5,hy=2+by+3;for(let a=0;a<64;a++){const th=a/64*Math.PI*2;P(o.sunhalo,Math.round(hc+Math.cos(th)*9),Math.round(hy+Math.sin(th)*9))}for(let k=0;k<8;k++){const th=k/8*Math.PI*2;for(let r=11;r<14;r++)P(k%2?o.sunhalo:'#fff8d0',Math.round(hc+Math.cos(th)*r),Math.round(hy+Math.sin(th)*r))}}
 if(o.moonback){for(let a=0;a<80;a++){const th=-Math.PI*.15+a/80*Math.PI*1.3;for(const r of[11,12,13])P(r===13?o.moonback2||'#a8b8d8':o.moonback,Math.round(cx-3+Math.cos(th+Math.PI*.35)*r),Math.round(12+by+Math.sin(th+Math.PI*.35)*r*.9))}}
 if(o.clock){const hc=cx-.5,hy=5+by;for(let a=0;a<56;a++){const th=a/56*Math.PI*2;P(o.clock,Math.round(hc+Math.cos(th)*9),Math.round(hy+Math.sin(th)*9))}for(let k=0;k<12;k++){const th=k/12*Math.PI*2+(fr>>2)*.13;P(k%3?o.clock:'#ffffff',Math.round(hc+Math.cos(th)*11),Math.round(hy+Math.sin(th)*11))}for(let r=0;r<7;r++)P(o.clock2||'#c8ccd8',Math.round(hc+r*.7),Math.round(hy-r*.7))}
 // wings (behind everything)
 if(o.wings){const f=pose.wf?1:0,c1=o.wc1,c2=o.wc2,c3=o.wc3||c2,L=side?11:14;
  for(const sd of(side?[-1]:[-1,1])){const x0=side?cx-2:cx+sd*2;
   for(let j=0;j<L;j++){const X=x0+sd*j,top=8+by-Math.floor(j*(f?.2:.6))+(f?2:0),bot=19+by-Math.floor(j*(f?.15:.5))-(o.wings!=='angel'&&j%4===0&&j>2?2:0)-(j>L-4?(j-(L-4))*2:0);
    for(let y=top;y<=bot;y++){let col=c1;
     if(o.wings==='demon'||o.wings==='dragon'){if(j%4===3)col=c2;if(o.wings==='dragon'&&(y+j)%3===0)col=c2;if(y===top)col=c3}
     else if(o.wings==='fire'){const q=(y-top)/(bot-top+1);col=q<.3?c3:q<.7?c1:c2;if((j+f)%3===0&&y<top+2)continue}
     else if(o.wings==='bone'){if(j%3!==0&&y!==top)continue;col=y===top?c3:c1}
     else if(o.wings==='angel'){if((bot-y)%3===0)col=c2;if(j>L-5&&(bot-y)%3!==1)col=c3;if(y===top)col='#ffffff'}
     else{col=(y+j)%5<2?c2:c1;if(y===top||j===L-1)col=c3}
     if(o.wings==='butterfly'||o.wings==='fairy'||o.wings==='mecha'||o.wings==='leaf')continue;
     P(col,X,y)}
    if(o.wings==='demon'&&j===L-1)P(c3,X,top-1,1,2)}}}
 if(o.wings==='butterfly'||o.wings==='fairy'||o.wings==='leaf'){const f=pose.wf?1:0;for(const sd of(side?[-1]:[-1,1])){const x0=side?cx-2:cx+sd*2;
   const lobe=(ex,ey,rx,ry)=>{for(let yy=-ry;yy<=ry;yy++)for(let xx=-rx;xx<=rx;xx++){const d=(xx*xx)/(rx*rx)+(yy*yy)/(ry*ry);if(d>1)continue;P(d>.7?o.wc2:((xx*3+yy*5)&7)===0?o.wc3:o.wc1,x0+sd*ex+xx,ey+yy)}};
   lobe(7-f,9+by+f,7-f*2,5-f);lobe(5,17+by,4-f,3)}}
 if(o.wings==='mecha'){const f=pose.wf?1:0;for(const sd of(side?[-1]:[-1,1])){const x0=side?cx-2:cx+sd*3;for(let k=0;k<4;k++){const X=x0+sd*(1+k*3),y=7+k-f*(3-k)+by;P(o.wc1,sd<0?X-1:X,y,2,11-k*2);P(o.wc3,sd<0?X-1:X,y+11-k*2,2,1)}P(o.wc2,sd<0?x0-12:x0,9+by,12,1)}}
 if(o.collar&&!back&&!side){P(o.collar,cx-7,7+by,2,6);P(o.collar,cx+5,7+by,2,6);P(o.collar2||o.collar,cx-6,8+by,1,4);P(o.collar2||o.collar,cx+5,8+by,1,4)}
 if(o.quiver){if(side){P(o.quiver,cx-6,10+by,2,8);P('#e8e0d0',cx-6,7+by,1,3);P('#e04a3a',cx-5,7+by,1,2)}else if(!back){P(o.quiver,cx-7,9+by,2,4);P('#e8e0d0',cx-7,6+by,1,3);P('#e04a3a',cx-6,6+by,1,2);P('#e04a3a',cx-8,7+by,1,2)}}
 if(o.pack){if(side)P(o.pack,cx-8,10+by,5,9);else if(!back){P(o.pack,cx-6,9+by,12,2);P(o.pack2||'#5a3a1a',cx-3,12+by,1,4);P(o.pack2||'#5a3a1a',cx+2,12+by,1,4)}}
 // cape behind (front/side)
 if(o.cape&&!back){if(side)P(o.cape,cx-6-(mv?Math.round(Math.abs(s)):0),11+by,3,11);else{P(o.cape,cx-7,12+by,2,9);P(o.cape,cx+5,12+by,2,9)}}
 // staff behind when facing up
 if(o.staff&&back){P(o.wood,cx-7,5+by,1,19);SH(cx-7,2+by)}
 const y0b=2+by;
 if(o.style==='long'&&back)P(o.hair,cx-5,9+by,10,6);
 if(o.hx==='tail'&&side&&o.style!=='hood')P(o.hair,cx-6,y0b+3,2,9);
 // legs / dress
 if(o.dress){for(let y=15;y<=23;y++){const w=8+Math.floor((y-15)/2);P(o.dress,cx-Math.floor(w/2),y+(y<18?by:0),w,1)}
  P(o.dress2,cx-1,16+by,1,7);P(o.boot,cx-3+(s>0?-1:0),24,2,1);P(o.boot,cx+1+(s<0?1:0),24,2,1)}
 else if(!side){[[cx-4,0],[cx+1,1]].forEach(([X,k])=>{const yb=23-lift[k];P(o.legs,X,18,3,yb-18-1);P(o.boot,X,yb-1,3,2)})}
 else{const L=[[cx-2-off,0,o.legs2||o.legs],[cx-2+off,1,o.legs]];L.forEach(([X,k,col])=>{const yb=23-lift[k];P(col,X,18,3,yb-18-1);P(o.boot,X,yb-1,3,2)})}
 // torso
 const tw=side?7:8,tx=side?cx-3:cx-4;P(o.top,tx,12+by,tw,6);P(o.belt,tx,16+by,tw,1);if(o.buckle&&!side&&!back)P(o.buckle,cx-1,16+by,2,1);
 if(o.top2&&!back){if(side)P(o.top2,tx+3,12+by,2,4);else P(o.top2,cx-1,12+by,2,4)}
 if(o.apron&&!back){if(side)P(o.apron,tx+3,13+by,4,7);else P(o.apron,cx-3,13+by,6,7)}
 if(o.style==='hood'){if(back)P(o.hood2,cx-5,11+by,10,8);else if(side)P(o.hood2,cx-5,11+by,5,7);else P(o.hood,cx-5,11+by,10,2)}
 // arms
 if(!side){P(o.arm||o.top,cx-6,12+by+asw,2,4);P(o.skin,cx-6,16+by+asw,2,1);
  if(pose.atk&&!back){P(o.arm||o.top,cx+4,9+by,2,4);P(o.skin,cx+4,8+by,2,1)}else{P(o.arm||o.top,cx+4,12+by-asw,2,4);P(o.skin,cx+4,16+by-asw,2,1)}}
 if(!side&&!back){if(o.pat==='stripe'){P(o.top2,cx-4,13+by,8,1);P(o.top2,cx-4,15+by,8,1)}else if(o.pat==='vest'){P(o.top2,cx-2,12+by,4,4);P(o.top,cx-1,12+by,2,4);P(o.shirt||'#e8e0d0',cx-1,12+by,2,3)}else if(o.pat==='plate'){P(o.top2,cx-7,11+by,3,2);P(o.top2,cx+4,11+by,3,2);P(o.top2,cx-3,13+by,6,1)}else if(o.pat==='sash'){for(let i=0;i<5;i++)P(o.top2,cx-4+i*2,12+by+i,2,1)}}
 if(!side&&!back&&o.pat==='kimono'){P(o.top2,cx-2,12+by,1,3);P(o.top2,cx+1,12+by,1,3);P(o.top2,cx-1,15+by,2,1);P(o.belt,cx-4,15+by,8,2);P(o.hatg||'#e0b040',cx-1,15+by,2,1)}
 if(!side&&!back&&o.pat==='suit'){P('#f0f0f0',cx-1,12+by,2,4);P(o.top2,cx-1,13+by,2,3)}
 if(!side&&!back){if(o.pat==='check'){for(let yy=12;yy<17;yy++)for(let xx=cx-4;xx<cx+4;xx++)if((xx+yy)%2===0)P(o.top2,xx,yy+by)}
  else if(o.pat==='heartp'){P(o.top2,cx-2,13+by);P(o.top2,cx+1,13+by);P(o.top2,cx-2,14+by,4,1);P(o.top2,cx-1,15+by,2,1)}
  else if(o.pat==='starp'){P(o.top2,cx-1,12+by,2,1);P(o.top2,cx-3,13+by,6,1);P(o.top2,cx-2,14+by,4,1);P(o.top2,cx-3,15+by,2,1);P(o.top2,cx+1,15+by,2,1)}
  else if(o.pat==='apron2'){P(o.top2,cx-3,13+by,6,5);P('#ffffff',cx-2,14+by,4,1)}}
 if(!side&&!back){const G=o.hatg||'#f0d060';
  if(o.pat==='rider'){P(o.top2,cx-4,12+by,8,1);P(o.top2,cx-1,12+by,2,4);P(o.top2,cx-4,14+by,2,1);P(o.top2,cx+2,14+by,2,1);P('#c8ccd8',cx-4,16+by,8,1);P(G,cx-1,16+by,2,1)}
  else if(o.pat==='mummyb'){for(let yy=12;yy<18;yy++)P(yy%2?'#c8c0a8':'#e8e0c8',cx-4+(yy%3),yy+by,6,1)}
  else if(o.pat==='skel'){P('#f0ece0',cx-1,12+by,2,5);P('#f0ece0',cx-3,13+by,6,1);P('#f0ece0',cx-3,15+by,6,1);P('#f0ece0',cx-2,17+by,4,1)}
  else if(o.pat==='jiwon'){for(let i=0;i<6;i++)P(o.top2,cx-4+i,12+by+i,2,1);P(o.skin,cx+2,12+by,2,2)}
  else if(o.pat==='cassock'){P('#ffffff',cx-1,12+by,2,1);for(let yy=13;yy<18;yy+=2)P('#8a8e9e',cx,yy+by);P(G,cx+2,13+by,1,3);P(G,cx+1,14+by,3,1)}
  else if(o.pat==='thai'){P('#f0c040',cx-4,12+by,8,1);P('#f0c040',cx-3,13+by,6,1);P('#e03030',cx-1,13+by,2,1);P('#f0c040',cx-4,16+by,8,1);P('#f0c040',cx-6,14+by,2,1);P('#f0c040',cx+4,14+by,2,1)}
  else if(o.pat==='emblem'){P(o.top2,cx-2,13+by,4,3);P(o.top2,cx-1,16+by,2,1);P(G,cx-1,14+by,2,1)}
  else if(o.pat==='astro'){P('#c8ccd8',cx-3,13+by,6,3);P('#e03030',cx-2,14+by);P('#3ab0f0',cx+1,14+by);P('#c8ccd8',cx-4,16+by,8,1)}}
 if(!side&&!back){if(o.pat==='gi'){P('#e8e8e8',cx-1,12+by,1,3);P('#c8c8c8',cx,12+by,1,3);P(o.skin,cx-1,12+by,2,1);P(o.top2,cx-4,16+by,8,1);P(o.top2,cx+1,17+by,1,2)}
  else if(o.pat==='talisman'){P('#f0d040',cx-3,12+by,1,5);P('#f0d040',cx+2,12+by,1,5);P('#c03030',cx-3,14+by);P('#c03030',cx+2,15+by);P(o.top2,cx-4,16+by,8,1)}}
 if(side&&o.pat==='plate')P(o.top2,cx-1,11+by,3,2);
 if(o.quiver&&back){P(o.quiver,cx-2,9+by,4,10);P(o.quiver2||'#c8a060',cx-2,12+by,4,1);for(let i=0;i<3;i++){P('#e8e0d0',cx-2+i,6+by,1,3);P('#e04a3a',cx-2+i,5+by)}}
 if(o.pack&&back){P(o.pack,cx-6,10+by,12,11);P(o.pack2||'#5a3a1a',cx-6,10+by,12,3);P('#f0c040',cx-1,15+by,3,3);P('#fff0a0',cx-1,15+by);P(o.pack2||'#5a3a1a',cx-6,20+by,12,1)}
 if(o.cape&&back){P(o.cape,cx-6,11+by,12,11);P(o.cape2,cx-2,12+by,1,9);P(o.cape2,cx+1,12+by,1,9);if(mv)P(o.cape2,cx-6+(s>0?0:9),21+by,3,1)}
 if(o.scarf){if(side){P(o.scarf,cx-3,11+by,7,2);P(o.scarf,cx-6,11+by+(mv&&s>0?1:0),3,2)}else{P(o.scarf,cx-4,11+by,8,2);if(!back)P(o.scarf,cx+1,13+by,2,2+(mv?Math.round(Math.abs(s)):0));else P(o.scarf,cx-2,13+by,2,3)}}
 // head (rounded shapes)
 const y0=2+by,HR=[[-3,6],[-4,8],[-5,10],[-5,10],[-5,10],[-5,10],[-5,10],[-4,8],[-3,6]],HS=[[-3,7],[-4,8],[-4,9],[-4,9],[-4,9],[-4,9],[-4,9],[-4,8],[-3,6]];
 const rows=(R,col,f=0,to=8)=>{for(let i=f;i<=to;i++)P(col,cx+R[i][0],y0+i,R[i][1],1)};
 const hD=o.hairD||o.hood2||o.hair2;
 if(o.style==='hood'&&!side)P(o.hood,cx-1,y0-1,2,1);
 if(side){rows(HS,headCol);
  if(o.style==='bald'){P(o.hair2,cx-4,y0+3,2,3);P(o.hair2,cx+1,y0+3,3,1)}
  else{P(o.skin,cx+1,y0+3,4,5);P(o.skin,cx,y0+8,3,1);P(o.skin,cx+5,y0+5);P(headCol,cx+1,y0+3,3,1);if(o.style==='hood'){P(o.hood2,cx+1,y0+3,4,1);P(o.hood,cx-5,y0+3,1,6);P(o.hood,cx-1,y0+8,2,1)}}
  if(o.style==='long'){P(o.hair,cx-5,y0+2,2,11);P(hD,cx-4,y0+4,1,8)}
  if(o.style==='hair')P(hD,cx-3,y0+2,1,4);
  if(pose.blink)P('#2a2020',cx+3,y0+6);else P(o.eye,cx+3,y0+5,1,2);
  if(o.beard){P(o.beard,cx,y0+6,5,3);P(o.beard,cx+1,y0+9,3,1);P(o.skin,cx+3,y0+6,1,1)}}
 else{rows(HR,back&&o.style==='bald'?o.skin:headCol);
  if(back){if(o.style==='bald')P(o.hair2,cx-5,y0+3,10,2);else{P(hD,cx-2,y0+2,1,6);P(hD,cx+1,y0+2,1,6)}
   if(o.style==='long'){P(o.hair,cx-5,y0+8,10,5);P(hD,cx-2,y0+8,1,5);P(hD,cx+1,y0+8,1,5);P(o.hair,cx-4,y0+13,8,1)}}
  else{if(o.style==='bald'){P(o.skin,cx-5,y0+2,10,6);P(o.hair2,cx-5,y0+3,1,3);P(o.hair2,cx+4,y0+3,1,3);P(o.hair2,cx-3,y0+4,2,1);P(o.hair2,cx+1,y0+4,2,1)}
   else if(o.style==='hood'){P(o.skin,cx-3,y0+3,6,5);P(o.hood2,cx-3,y0+3,6,1);P(o.hood2,cx-3,y0+4,1,3);rows(HR,o.hood,8,8)}
   else{P(o.skin,cx-4,y0+3,8,5);P(o.skin,cx-3,y0+8,6,1);P(o.hair,cx-4,y0+3,3,1);P(o.hair,cx+1,y0+3,3,1);P(o.hair,cx-5,y0+3,1,4);P(o.hair,cx+4,y0+3,1,4);P(hD,cx-2,y0+1,1,2)}
   if(o.style==='long'){P(o.hair,cx-6,y0+3,2,10);P(o.hair,cx+4,y0+3,2,10);P(hD,cx-6,y0+6,1,6);P(hD,cx+5,y0+6,1,6)}
   if(pose.blink){P('#2a2020',cx-3,y0+6,2,1);P('#2a2020',cx+1,y0+6,2,1)}else{P(o.eye,cx-3,y0+5,1,2);P(o.eye,cx+2,y0+5,1,2);if(o.glow){P('#ffffff',cx-3,y0+5);P('#ffffff',cx+2,y0+5)}}
   if(o.blush){P(o.blush,cx-4,y0+7);P(o.blush,cx+3,y0+7)}
   if(o.beard){P(o.beard,cx-4,y0+6,8,3);P(o.beard,cx-3,y0+9,6,1);P(o.skin,cx-1,y0+6,2,1);P('#8a4a3a',cx-1,y0+7,2,1)}}}
 if(o.style!=='hood'&&o.style!=='bald'){const H=o.hair;
  if(o.hx==='spiky'){P(H,cx-4,y0-1,2,1);P(H,cx-1,y0-2,2,2);P(H,cx+2,y0-1,2,1);P(H,cx-5,y0,1,1);P(H,cx+4,y0,1,1)}
  if(o.hx==='bun'){P(H,cx-2,y0-3,4,3);P(hD,cx-1,y0-2,2,1)}
  if(o.hx==='tail'){if(back){P(H,cx-1,y0+5,3,9);P(hD,cx,y0+6,1,7)}else if(!side)P(H,cx+5,y0+3,2,7)}}
 if(o.halo){const hy=y0-4-(o.hat==='witch'?3:0);P(o.halo,cx-3,hy,6,1);P(o.halo,cx-4,hy+1,1,1);P(o.halo,cx+3,hy+1,1,1);P(o.halo,cx-3,hy+2,6,1);P('#fffbe0',cx-2,hy,2,1)}
 if(o.hat&&o.style!=='hood'&&!o.tusk){const a=o.hatc,b=o.hatc2;
  if(o.hat==='witch'){P(a,cx-7,y0+1,15,1);P(a,cx-6,y0,13,1);P(a,cx-4,y0-1,9,1);P(b,cx-4,y0-1,9,1);P(a,cx-3,y0-2,7,1);P(a,cx-2,y0-3,5,1);P(a,cx-1,y0-4,4,1);P(a,cx,y0-5,3,1);P(a,cx+2,y0-6,2,1);P(a,cx+3,y0-7,1,1);P(o.hatg||'#e0b040',cx-1,y0-1,2,1)}
  else if(o.hat==='helm'){if(o.lamp){P('#fff8a0',cx-1,y0-2,2,2);P('#ffffff',cx-1,y0-2)}P(a,cx-5,y0-1,10,5);P(a,cx-4,y0-2,8,1);P(b,cx-5,y0+3,10,1);P('#1a1a22',cx-4,y0+4,8,1);if(!back&&!side){P(a,cx-5,y0+4,2,4);P(a,cx+3,y0+4,2,4)}P(o.hatg||'#d83a3a',cx-1,y0-5,2,3);P(o.hatg||'#d83a3a',side?cx-3:cx-1,y0-4,side?3:2,1)}
  else if(o.hat==='beret'){P(a,cx-5,y0,11,2);P(a,cx-4,y0-1,9,1);P(b,cx-5,y0+1,11,1);P(a,cx,y0-2,1,1)}
  else if(o.hat==='bandana'){P(a,cx-5,y0+1,10,2);P(b,cx-5,y0+2,10,1);if(!back)P(a,cx+5,y0+2,2,1);P(a,side?cx-6:cx+6,y0+3,1,2)}
  else if(o.hat==='crown'){P('#e0b040',cx-4,y0-1,8,2);P('#e0b040',cx-4,y0-2,1,1);P('#e0b040',cx-1,y0-3,2,2);P('#e0b040',cx+3,y0-2,1,1);P(a,cx-1,y0-1,2,1)}
  else if(o.hat==='cap'){P(a,cx-5,y0-1,10,3);P(b,cx-6,y0+1,13,1);P(o.hatg||'#e04a3a',cx+2,y0-4,1,3);P(o.hatg||'#e04a3a',cx+3,y0-5,1,2)}
  else if(o.hat==='cat'){P(a,cx-5,y0-2,3,3);P(a,cx+2,y0-2,3,3);P('#f0a0b0',cx-4,y0-1,1,1);P('#f0a0b0',cx+3,y0-1,1,1)}
  else if(o.hat==='bunny'){P(a,cx-4,y0-7,2,8);P(a,cx+2,y0-7,2,8);P('#f0b0c0',cx-3,y0-6,1,5);P('#f0b0c0',cx+3,y0-6,1,5);P(b,cx-4,y0+1,8,1)}
  else if(o.hat==='kabuto'){P(a,cx-5,y0-1,10,4);P(b,cx-7,y0+2,14,1);P(b,cx-6,y0+3,2,2);P(b,cx+4,y0+3,2,2);P(o.hatg||'#e0b040',cx-4,y0-5,1,4);P(o.hatg||'#e0b040',cx+3,y0-5,1,4);P(o.hatg||'#e0b040',cx-3,y0-2,1,1);P(o.hatg||'#e0b040',cx+2,y0-2,1,1);P(o.hatg||'#e0b040',cx-1,y0,2,1)}
  else if(o.hat==='flower'){P('#4a9a3a',cx-5,y0+1,10,1);P('#f06a8a',cx-5,y0,2,2);P('#f0d050',cx-2,y0-1,2,2);P('#a06af0',cx+1,y0-1,2,2);P('#f06a8a',cx+4,y0,2,2);P('#ffffff',cx-1,y0-1)}
  else if(o.hat==='tiara'){P('#e8e8f0',cx-4,y0,8,1);P('#e8e8f0',cx-3,y0-1,1,1);P('#e8e8f0',cx+2,y0-1,1,1);P(a,cx-1,y0-2,2,2);P('#ffffff',cx-1,y0-2)}
  else if(o.hat==='pumpkin'){P('#e07a20',cx-5,y0-1,10,9);P('#b85a10',cx-2,y0-1,1,9);P('#b85a10',cx+1,y0-1,1,9);P('#3a7a2a',cx-1,y0-3,2,2);P('#ffe060',cx-3,y0+3,2,2);P('#ffe060',cx+1,y0+3,2,2);P('#ffe060',cx-3,y0+6,6,1);P('#e07a20',cx-2,y0+6,1,1);P('#e07a20',cx+1,y0+6,1,1)}
  else if(o.hat==='chef'){P('#f4f4f4',cx-4,y0-5,8,6);P('#f4f4f4',cx-5,y0-6,10,3);P('#d8d8e0',cx-4,y0,8,1)}
  else if(o.hat==='pirate'){P(a,cx-7,y0,15,2);P(a,cx-4,y0-2,8,2);P(b,cx-7,y0+1,15,1);P('#f0f0f0',cx-1,y0-1,2,1)}
  else if(o.hat==='santa'){P(a,cx-5,y0-1,10,2);P(a,cx-3,y0-3,6,2);P(a,cx+1,y0-5,3,2);P('#ffffff',cx+4,y0-5,2,2);P('#ffffff',cx-6,y0+1,12,2)}
  else if(o.hat==='antenna'){P(a,cx-3,y0-4,1,4);P(a,cx+2,y0-4,1,4);P(o.hatg||'#7af0a0',cx-4,y0-6,2,2);P(o.hatg||'#7af0a0',cx+2,y0-6,2,2)}
  else if(o.hat==='mush'){P(a,cx-7,y0-1,14,3);P(a,cx-5,y0-3,10,2);P('#ffffff',cx-4,y0-2,2,1);P('#ffffff',cx+2,y0-1,2,1);P('#ffffff',cx-1,y0-3,2,1)}
  else if(o.hat==='bow'){P(a,cx+1,y0-2,3,3);P(a,cx+5,y0-2,3,3);P(b,cx+4,y0-1,1,1)}
  else if(o.hat==='goggles'){P(b,cx-5,y0+1,10,1);P(a,cx-4,y0,3,2);P(a,cx+1,y0,3,2);P('#bfe8ff',cx-3,y0,1,1);P('#bfe8ff',cx+2,y0,1,1)}
  else if(o.hat==='antler'){P(a,cx-4,y0-4,1,4);P(a,cx-6,y0-3,2,1);P(a,cx-5,y0-5,1,1);P(a,cx+3,y0-4,1,4);P(a,cx+4,y0-3,2,1);P(a,cx+4,y0-5,1,1)}
  else if(o.hat==='fox'){P(a,cx-5,y0-2,3,2);P(a,cx-4,y0-3,1,1);P(a,cx+2,y0-2,3,2);P(a,cx+3,y0-3,1,1);P('#ffffff',cx-4,y0-1);P('#ffffff',cx+3,y0-1)}
  else if(o.hat==='dhorn'){P(a,cx-4,y0-1,1,1);P(a,cx-5,y0-3,1,2);P(o.hatg||a,cx-6,y0-4,1,1);P(a,cx+3,y0-1,1,1);P(a,cx+4,y0-3,1,2);P(o.hatg||a,cx+5,y0-4,1,1)}
  else if(o.hat==='visor'||o.hat==='crest'||o.hat==='warhelm'){P(a,cx-5,y0-1,10,9);P(a,cx-4,y0-2,8,1);if(!back){if(side){P(o.hatg,cx+1,y0+3,4,2);P(b,cx+1,y0+6,4,2)}else{P(o.hatg,cx-4,y0+3,8,2);P('#ffffff',cx-3,y0+3,2,1);P(b,cx-3,y0+6,6,2);P(b,cx-1,y0+5,2,1)}}
   if(o.hat==='visor')P(b,cx-1,y0-4,2,2);
   if(o.hat==='crest'){P(o.hatg2||'#f0c040',cx-5,y0-5,1,2);P(o.hatg2||'#f0c040',cx-4,y0-3,1,1);P(o.hatg2||'#f0c040',cx-3,y0-2,2,1);P(o.hatg2||'#f0c040',cx+4,y0-5,1,2);P(o.hatg2||'#f0c040',cx+3,y0-3,1,1);P(o.hatg2||'#f0c040',cx+1,y0-2,2,1)}
   if(o.hat==='warhelm'){P(b,cx-6,y0-3,1,3);P(b,cx+5,y0-3,1,3);P(b,cx-1,y0-5,2,3);P(b,cx-7,y0-4,1,1);P(b,cx+6,y0-4,1,1)}}
  else if(o.hat==='elf'){P(a,cx-5,y0,10,2);P(a,cx-3,y0-2,6,2);P(a,cx-1,y0-4,4,2);P(a,cx+3,y0-5,3,1);P('#f0d060',cx+6,y0-5,1,2);P('#f0f0f0',cx-5,y0+1,10,1);if(!back&&!side){P(o.skin,cx-6,y0+4,1,2);P(o.skin,cx+5,y0+4,1,2)}}
  else if(o.hat==='skullmask'){if(!back){if(side){P('#f0ece0',cx+1,y0+2,4,6);P('#1a1a1a',cx+3,y0+4,1,2)}else{P('#f0ece0',cx-4,y0+2,8,6);P('#1a1a1a',cx-3,y0+4,2,2);P('#1a1a1a',cx+1,y0+4,2,2);P('#1a1a1a',cx-1,y0+6);P('#1a1a1a',cx-3,y0+7,6,1);P('#f0ece0',cx-2,y0+7);P('#f0ece0',cx,y0+7);P('#f0ece0',cx+2,y0+7)}}}
  else if(o.hat==='astro'){P('#d8f0ff',cx-6,y0-2,12,1);P('#d8f0ff',cx-6,y0+8,12,1);P('#d8f0ff',cx-7,y0-1,1,9);P('#d8f0ff',cx+6,y0-1,1,9);P('#ffffff',cx-5,y0-1,2,2);P('#c8ccd8',cx-5,y0+9,10,1)}
  else if(o.hat==='chada'){const G='#f0c040',D='#b08a20';P(G,cx-5,y0,10,2);P(D,cx-5,y0+1,10,1);P(G,cx-4,y0-2,8,2);P(D,cx-4,y0-1,8,1);P(G,cx-3,y0-4,6,2);P(G,cx-2,y0-6,4,2);P(D,cx-2,y0-5,4,1);P(G,cx-1,y0-10,2,4);P('#e03a3a',cx-1,y0,2,1);P('#3ac0e0',cx-1,y0-3,2,1);if(!back){P(G,cx-6,y0+2,1,5);P(G,cx+5,y0+2,1,5)}}
  else if(o.hat==='oni'){if(!back){if(side){P(a,cx+1,y0+2,4,6);P('#ffe060',cx+3,y0+4,1,1);P('#ffffff',cx+3,y0+7,1,2)}else{P(a,cx-4,y0+2,8,6);P(b,cx-4,y0+3,3,1);P(b,cx+1,y0+3,3,1);P('#ffe060',cx-3,y0+4,2,1);P('#ffe060',cx+1,y0+4,2,1);P('#1a1a1a',cx-3,y0+6,6,1);P('#ffffff',cx-3,y0+7,1,2);P('#ffffff',cx+2,y0+7,1,2)}}P('#f0e8d0',cx-4,y0-3,1,3);P('#f0e8d0',cx+3,y0-3,1,3);P('#f0e8d0',cx-5,y0-4);P('#f0e8d0',cx+4,y0-4)}
  else if(o.hat==='plague'){P(a,cx-7,y0+1,14,1);P(a,cx-4,y0-3,8,4);P(b,cx-4,y0,8,1);if(!back){if(side){P('#d8ccb0',cx+1,y0+3,4,4);P('#d8ccb0',cx+5,y0+5,3,2);P('#1a1a1a',cx+2,y0+4)}else{P('#d8ccb0',cx-4,y0+3,8,4);P('#d8ccb0',cx-1,y0+7,2,3);P('#3a3a3a',cx-3,y0+4,2,1);P('#3a3a3a',cx+1,y0+4,2,1)}}}
  else if(o.hat==='cowboy'){P(a,cx-8,y0+1,16,1);P(a,cx-6,y0,12,1);P(a,cx-4,y0-3,8,3);P(b,cx-1,y0-3,2,1);P(b,cx-4,y0-1,8,1)}
  else if(o.hat==='mask'){if(!back){if(side)P(a,cx,y0+4,5,2);else{P(a,cx-5,y0+4,10,2);P(o.eye,cx-3,y0+5);P(o.eye,cx+2,y0+5);P('#ffffff',cx-3,y0+4);P('#ffffff',cx+2,y0+4)}}if(!side)P(a,back?cx-1:cx+5,y0+5,2,3)}
  else if(o.hat==='veil'){P(a,cx-6,y0-1,12,4);P(a,cx-6,y0+3,2,8);P(a,cx+4,y0+3,2,8);if(!back)P('#ffffff',cx-4,y0+2,8,1);else P(a,cx-6,y0+3,12,8)}
  else if(o.hat==='mitre'){const W=[3,4,5,6,7,8,8];for(let i=0;i<7;i++)P(a,cx-Math.floor(W[i]/2),y0-6+i,W[i],1);P(o.hatg||'#f0c040',cx-1,y0-6,2,7);P(o.hatg||'#f0c040',cx-2,y0-3,4,1);P(b,cx-4,y0,8,1)}
  else if(o.hat==='dskull'){const B='#ece4d0',D='#a89c80';P(B,cx-6,y0-2,12,5);P(B,cx-5,y0-3,10,1);P(B,cx-6,y0+3,2,6);P(B,cx+4,y0+3,2,6);if(!back){P('#2a1a1a',cx-4,y0,3,2);P('#2a1a1a',cx+1,y0,3,2);P(o.hatg||'#ff4a2a',cx-3,y0+1);P(o.hatg||'#ff4a2a',cx+2,y0+1);P(D,cx-1,y0-2,2,4)}P(B,cx-8,y0-5,2,4);P(B,cx-9,y0-7,1,3);P(B,cx+6,y0-5,2,4);P(B,cx+8,y0-7,1,3);P(D,cx-7,y0-1,1,2);P(D,cx+6,y0-1,1,2)}
  else if(o.hat==='roman'){P(a,cx-5,y0-1,10,5);P(a,cx-6,y0+3,2,5);P(a,cx+4,y0+3,2,5);P(b,cx-5,y0+2,10,1);for(let i=0;i<10;i++){const h=i<2||i>7?2:3;P(o.hatg||'#c03030',cx-5+i,y0-1-h,1,h)}P('#ffffff',cx-2,y0-4,1,1)}
  else if(o.hat==='wizhat'){P(a,cx-7,y0+1,15,1);P(b,cx-6,y0,13,1);const W=[9,8,7,6,5,4,3,3,2];W.forEach((w,i)=>P(a,cx-Math.floor(w/2)-Math.floor(i/3),y0-1-i,w,1));P(a,cx-6,y0-10,3,1);P(a,cx-7,y0-9,1,1);P('#f0d060',cx-8,y0-10);P('#f0d060',cx-2,y0-3);P('#f0d060',cx+1,y0-1);P('#f0d060',cx-3,y0-6);P(b,cx-4,y0-1,9,1)}
  else if(o.hat==='circlet'){P(o.hatg||'#f0c040',cx-5,y0+2,10,1);P(a,cx-1,y0+1,2,2);P('#ffffff',cx-1,y0+1)}
  else if(o.hat==='headband'){P(a,cx-5,y0+2,10,2);if(!back)P(o.hatg||'#ffffff',cx-1,y0+2,2,2);P(a,side?cx-7:cx+5,y0+3,3,1);P(a,side?cx-8:cx+6,y0+4+((fr>>1)%2),2,1)}
  else if(o.hat==='kasa'){const S1='#d8c080',S2='#a89050';[[2,-4],[6,-3],[10,-2],[14,-1],[17,0]].forEach(([w,dy],i)=>P(i%2?S2:S1,cx-Math.floor(w/2),y0+dy,w,1));P(S2,cx-8,y0+1,17,1);P('#c03030',cx-1,y0-3,2,1)}
  else if(o.hat==='horn'){P(a,cx-5,y0,10,2);P('#efe6d0',cx-6,y0-2,1,3);P('#efe6d0',cx-7,y0-3,1,1);P('#efe6d0',cx+5,y0-2,1,3);P('#efe6d0',cx+6,y0-3,1,1)}}
 if(o.bird){const bx=side?cx-4:cx-7,byy=9+by+(mv&&Math.sin(ph)>0?-1:0),C1=o.bird==='parrot'?'#e03030':'#8a5a32',C2=o.bird==='parrot'?'#3a8ae0':'#5a3a1a',C3=o.bird==='parrot'?'#f0d040':'#e8dcc0';
  P(C1,bx,byy-3,3,3);P(C1,bx-1,byy-2,1,2);P(C3,bx+3,byy-2,1,1);P('#1a1a1a',bx+2,byy-3);P(C2,bx-1,byy,4,2);P(C2,bx-2,byy+1,1,2);P(C3,bx,byy-1,2,1)}
 if(o.tome){const ty=7+by+((fr>>2)%2);P('#5a2a1a',cx-13,ty,6,7);P('#fff8e0',cx-12,ty+1,4,5);P(o.tome,cx-13,ty,6,1);P(o.tome,cx-13,ty+6,6,1);P(o.tome,cx-10,ty+2,1,3);P(o.tome,cx-11,ty+3,3,1)}
 if(o.beads&&!back&&!side){[[-4,12],[-3,13],[-2,14],[-1,15],[0,15],[1,14],[2,13],[3,12]].forEach(([dx,dy],i)=>P(i%2?o.beads:'#f0d060',cx+dx,dy+by))}
 if(o.chains&&!back){for(let i=0;i<8;i++)P(i%2?'#8a8e9e':'#d8dce8',cx-4+i,12+by+Math.floor(i*.7));for(let i=0;i<4;i++)P(i%2?'#8a8e9e':'#d8dce8',cx+5+(i%2),17+by+i)}
 if(o.orbs4){const pts=[[-11,6],[10,8],[-10,18],[9,19]],cols=['#ff5a3a','#5ab8f0','#5ad06a','#f0d040'],r=(fr>>1)%4;pts.forEach(([dx,dy],i)=>{const c=cols[(i+r)%4];P(c,cx+dx,dy+by,2,2);P('#ffffff',cx+dx,dy+by)})}
 if(o.skulls){[[-12,7],[9,3]].forEach(([dx,dy],i)=>{const yy=dy+by+(((fr>>1)+i)%2);P('#ece4d0',cx+dx,yy,3,3);P('#ece4d0',cx+dx+1,yy+3);P(o.skulls,cx+dx,yy+1);P(o.skulls,cx+dx+2,yy+1)})}
 if(o.ofuda){[[-11,9],[9,5],[10,16]].forEach(([dx,dy],i)=>{const yy=dy+by+(((fr>>1)+i)%2);P('#f0e080',cx+dx,yy,2,4);P('#c03030',cx+dx,yy+1,2,1);P('#c03030',cx+dx+1,yy+3)})}
 // side arm (front of body)
 if(side){if(o.ham!==undefined){if(pose.ham){P(o.top,cx,7+by,2,6);P(o.skin,cx,6+by,2,1);P(o.wood,cx+1,2+by,1,5);P('#5d6070',cx-1,0+by,4,3);P('#9aa0b0',cx-1,0+by,4,1)}
   else{P(o.top,cx,13+by,5,2);P(o.skin,cx+5,13+by,1,2);P(o.wood,cx+6,13+by,3,1);P('#5d6070',cx+8,11+by,3,4);P('#9aa0b0',cx+8,11+by,1,4)}}
  else if(pose.atk){P(o.arm||o.top,cx+1,9+by,2,4);P(o.skin,cx+2,8+by,2,1)}
  else if(o.staff){P(o.arm||o.top,cx,13+by,5,2);P(o.skin,cx+5,13+by,1,2)}
  else{P(o.arm||o.top,cx-1-asw,12+by,2,4);P(o.skin,cx-1-asw,16+by,2,1)}}
 // staff
 if(o.shield&&!back){if(side)P(o.shield,cx-1,13+by,3,6);else{P(o.shield,cx-9,12+by,4,7);P(o.shield2||'#f0c040',cx-8,14+by,2,3);P(o.shield,cx-8,19+by,2,1)}}
 if(o.staff&&!back){const X=side?(pose.atk?cx+3:cx+6):cx+6,top=(pose.atk?-1:3)+by,T=WALIAS[o.staffT]||o.staffT,BL=o.blade||'#d8dce8';
  if(DRAWW[T])DRAWW[T](P,X,top,o,BL,side,cx);
  else if(T==='spear'){P(o.wood,X,top-6,1,29-top);P(BL,X-1,top-8,3,2);P(BL,X,top-10,1,2);P(o.orb,X-1,top-6,3,1);P(o.orb,X,top-5,1,2)}
  else if(T==='bow'){for(let i=0;i<23;i++){const dx=Math.round(3.4*Math.sin(Math.PI*i/22));P(o.wood,X+dx,top-6+i);if(i%5===2)P(o.orb,X+dx,top-6+i)}P('#e8e8e8',X,top-6,1,23);P(o.orb,X+3,top+3,1,4);P(o.orb,X+1,top-7,1,2);P(o.orb,X+1,top+16,1,2);P('#ffffff',X+2,top-4)}
  else if(T==='mace'){P(o.wood,X,top+2,1,15);P(o.orb,X-2,top-3,5,5);P(o.orb,X-3,top-2,1,3);P(o.orb,X+3,top-2,1,3);P(o.orb,X-1,top-5,3,2);P(o.orb,X,top-6);P(o.orb,X-4,top-1);P(o.orb,X+4,top-1);P('#ffffff',X-1,top-2,2,2);P(BL,X-2,top+1,5,1)}
  else if(T==='dagger'){const dg=(x0)=>{P(o.wood,x0,top+11,1,2);P(o.orb,x0-1,top+13,3,1);P(BL,x0,top+14,2,6);P('#ffffff',x0,top+14,1,5);P(BL,x0+1,top+20)};dg(X-1);if(!side)dg(cx-8)}
  else if(T==='katar'){P(BL,X,top+1,2,11);P('#ffffff',X,top+1,1,9);P(BL,X+2,top+3,1,7);P(o.orb,X-1,top+12,4,2);if(!side){P(BL,cx-8,top+3,2,10);P('#ffffff',cx-8,top+3,1,8);P(o.orb,cx-9,top+13,4,2)}}
  else if(T==='axe'){P(o.wood,X,top-3,1,22);P(BL,X+1,top-2,4,6);P(BL,X+5,top-4,1,10);P(BL,X-3,top-1,3,4);P(BL,X-4,top-2,1,6);P('#ffffff',X+4,top-3,1,8);P(o.orb,X,top-5,1,2);P(o.orb,X-1,top+1,3,1)}
  else if(T==='pick'){P(o.wood,X,top-1,1,20);P(BL,X-4,top-2,9,2);P(BL,X-5,top-1,1,2);P(BL,X+5,top-1,1,2);P(BL,X-6,top,1,1);P(BL,X+6,top,1,1);P('#ffffff',X-3,top-2,6,1)}
  else if(T==='hammer'){P(o.wood,X,top+1,1,18);P(o.orb,X-3,top-4,7,6);P(BL,X-3,top-2,7,1);P(BL,X-4,top-3,1,4);P(BL,X+4,top-3,1,4);P('#ffffff',X-2,top-4,2,1);P(o.orb,X-1,top+2,3,1)}
  else if(o.staffT==='sword'){P('#d8dce8',X,top-6,2,14);P('#ffffff',X,top-6,1,13);P(o.orb,X-2,top+8,6,1);P(o.wood,X,top+9,2,4);P(o.orb,X,top+13,2,1)}else{P(o.wood,X,top+3,1,23-top-3);P(o.wood2,X,top+3,1,2);SH(X,top,pose.atk)}}
 if(o.nose&&!back)P(o.nose,side?cx+4:cx-1,y0+6,2,1);
 if(o.fang&&!back){if(side)P('#ffffff',cx+3,y0+7,1,2);else{P('#ffffff',cx-3,y0+7,1,2);P('#ffffff',cx+2,y0+7,1,2)}}
 if(o.ghost){const W='#f4f4f8';P(W,cx-5,y0-1,10,2);P(W,cx-6,y0+1,12,10);P(W,cx-7,y0+11,14,12);for(let i=0;i<7;i++)P(W,cx-7+i*2+((fr>>1)%2),23,1,1);if(!back){if(side){P('#1a1a22',cx+2,y0+4,2,3)}else{P('#1a1a22',cx-3,y0+4,2,3);P('#1a1a22',cx+1,y0+4,2,3);P('#1a1a22',cx-1,y0+8,2,2)}}}
 if(o.tusk){if(side)P('#f3ecd8',cx+5,y0+6,1,3);else if(!back){P('#f3ecd8',cx-6,y0+5,1,3);P('#f3ecd8',cx+5,y0+5,1,3);P('#f3ecd8',cx-7,y0+4);P('#f3ecd8',cx+6,y0+4)}}
 shadeOutline(c);
 if(flip){const[f,fx]=mk(36,33);fx.translate(36,0);fx.scale(-1,1);fx.drawImage(c,0,0);c=f}
 hcache.set(key,c);return c}

const S_=(k,cat,n,t,look)=>({k,cat,n,t,look});
const CN=[['แดง','#c83a3a'],['ส้ม','#f08a2a'],['ส้มจีวร','#d8801a'],['ทอง','#f0c040'],['เขียว','#3a9a4a'],['ฟ้า','#5ab8f0'],['น้ำเงิน','#2a4a9a'],['ม่วง','#7a4ab8'],['ชมพู','#f0a0c0'],['ขาว','#f0f0f6'],['ดำ','#24242c'],['เงิน','#a8b0c0'],['น้ำตาล','#7a4a2a'],['เขียวมรกต','#2ab08a'],['ม่วงแดง','#b83a8a']];
const dk=(h,f=.65)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*f).toString(16).padStart(2,'0')).join('');
const lt=h=>'#'+[1,3,5].map(i=>Math.round(255-(255-parseInt(h.slice(i,i+2),16))*.45).toString(16).padStart(2,'0')).join('');
const C=n=>CN.find(c=>c[0]===n)[1];
// --- 30 themed sets, each in 3 colourways ---
const TH=[
 ['ซากุระ',4,['ชมพู','แดง','ขาว'],(a,b,c)=>({hat:'flower',top:a,arm:lt(a),top2:c,pat:'kimono',belt:dk(a,.5),dress:a,dress2:dk(a,.8),wings:'butterfly',wc1:lt(a),wc2:dk(a),wc3:'#ffffff',staffT:'umbrella',orb:a,orb2:'#ffffff',wood:'#6a3a2a',aura:'sakura'})],
 ['นินจาเงา',3,['ดำ','น้ำเงิน','ม่วง'],(a,b,c)=>({hat:'bandana',hatc:a,hatc2:'#c03030',top:a,arm:lt(a),top2:'#c03030',pat:'sash',legs:a,legs2:dk(a),boot:dk(a,.4),scarf:'#c03030',staffT:'scythe',orb:'#c03030',wood:dk(a),blade:'#b8bcc8',blade2:'#5a5e6e',aura:'shadow'})],
 ['น้ำแข็งนิรันดร์',4,['ฟ้า','ขาว','ม่วง'],(a,b,c)=>({hat:'tiara',hatc:a,top:lt(a),arm:lt(a),top2:a,pat:'sash',dress:lt(a),dress2:a,wings:'crystal',wc1:lt(a),wc2:a,wc3:'#ffffff',staffT:'crystal',orb:lt(a),wood:'#c8d0e0',aura:'snow'})],
 ['ราชวงศ์',4,['ม่วง','แดง','น้ำเงิน'],(a,b,c)=>({hat:'crown',hatc:'#c03030',top:a,arm:lt(a),top2:'#f0c040',pat:'sash',legs:dk(a),legs2:dk(a,.4),boot:'#f0c040',cape:'#c03030',cape2:'#8a1a1a',staffT:'star',orb:'#f0d060',wood:'#f0c040',aura:'star'})],
 ['ซามูไรเพลิง',4,['แดง','ดำ','น้ำเงิน'],(a,b,c)=>({hat:'kabuto',hatc:a,hatc2:dk(a),hatg:'#f0c040',top:a,arm:'#2a2a2a',top2:'#f0c040',pat:'kimono',belt:'#1a1a1a',legs:'#2a2a2a',legs2:'#1a1a1a',boot:'#1a1a1a',staffT:'trident',orb:'#f0c040',wood:'#4a2a1a',aura:'flame'})],
 ['ฟักทองฮาโลวีน',3,['ม่วง','ดำ','เขียว'],(a,b,c)=>({hat:'pumpkin',top:dk(a),arm:dk(a),top2:'#e07a20',pat:'stripe',dress:dk(a,.5),dress2:dk(a,.35),wings:'demon',wc1:a,wc2:dk(a),wc3:'#e07a20',staffT:'lantern',orb:'#ffb43a',wood:'#3a2a1a',aura:'shadow'})],
 ['กระต่ายจันทรา',3,['ขาว','ชมพู','ฟ้า'],(a,b,c)=>({hat:'bunny',hatc:a,hatc2:dk(a,.85),top:a,arm:'#ffffff',top2:'#f0a0c0',dress:a,dress2:dk(a,.85),cape:'#c0a0f0',cape2:'#9a7ad0',staffT:'moon',orb:'#f0d060',wood:'#c0a0f0',aura:'bubble'})],
 ['จักรกลดาวเหล็ก',5,['ฟ้า','แดง','เขียว'],(a,b,c)=>({hat:'helm',hatc:'#3a4050',hatc2:'#1a2030',hatg:a,top:'#3a4050',arm:'#5a6070',top2:a,pat:'plate',legs:'#2a3040',legs2:'#1a2030',boot:a,wings:'mecha',wc1:'#5a6070',wc2:'#3a4050',wc3:a,staffT:'crystal',orb:a,wood:'#5a6070',aura:'lightning'})],
 ['สุภาพบุรุษ',2,['ดำ','น้ำตาล','น้ำเงิน'],(a,b,c)=>({hat:'cap',hatc:a,hatc2:dk(a),hatg:'#c03030',top:a,arm:lt(a),top2:'#c03030',pat:'suit',legs:a,legs2:dk(a),boot:'#101016',staffT:'umbrella',orb:a,orb2:lt(a),wood:'#c8a060'})],
 ['แมวเหมียว',2,['ส้ม','ดำ','ขาว'],(a,b,c)=>({hat:'cat',hatc:a,top:'#f8e8c8',arm:a,top2:a,pat:'stripe',legs:a,legs2:dk(a),boot:'#f8e8c8',scarf:'#e04a5a',staffT:'fish',orb:'#8ab8e0',wood:'#8a5a32',aura:'heart'})],
 ['เทวดาผู้พิทักษ์',5,['ขาว','ทอง','ฟ้า'],(a,b,c)=>({halo:'#f0d060',top:a,arm:'#ffffff',top2:'#f0d060',pat:'sash',dress:a,dress2:dk(a,.85),wings:'angel',wc1:lt(a),wc2:dk(a,.8),wc3:'#f0d060',staffT:'star',orb:'#f0d060',wood:'#f0e0a0',aura:'star'})],
 ['ภูตป่า',3,['เขียว','เขียวมรกต','ชมพู'],(a,b,c)=>({hat:'flower',top:a,arm:lt(a),top2:'#f0d050',pat:'sash',dress:a,dress2:dk(a),wings:'fairy',wc1:lt(a),wc2:a,wc3:'#ffffff',staffT:'branch',orb:'#f0a0c0',wood:'#6a4a2a',aura:'leaf'})],
 ['โจรสลัดทะเลใต้',3,['ดำ','แดง','น้ำตาล'],(a,b,c)=>({hat:'pirate',hatc:a,hatc2:'#f0c040',top:'#f0f0f0',arm:'#f0f0f0',top2:a,pat:'vest',shirt:'#f0f0f0',legs:'#3a2a1a',legs2:'#24180c',boot:'#2a1a10',cape:a,cape2:dk(a),staffT:'trident',orb:'#c8c8d0',wood:'#6a4a2a',aura:'gold'})],
 ['ซานต้าตัวน้อย',3,['แดง','เขียว','น้ำเงิน'],(a,b,c)=>({hat:'santa',hatc:a,top:a,arm:a,top2:'#ffffff',pat:'apron2',belt:'#1a1a1a',dress:a,dress2:'#ffffff',cape:'#ffffff',cape2:'#d8d8e0',staffT:'candy',orb:'#e03030',wood:'#f0f0f0',aura:'snow'})],
 ['เชฟจอมป่วน',2,['ขาว','แดง','ดำ'],(a,b,c)=>({hat:'chef',top:'#f4f4f4',arm:'#f4f4f4',top2:a===C('ขาว')?'#c03030':a,pat:'apron2',legs:'#2a2a34',legs2:'#1a1a22',boot:'#1a1a22',scarf:a===C('ขาว')?'#c03030':a,staffT:'carrot',orb:'#f08a2a',wood:'#c8a060'})],
 ['มังกรเพลิง',5,['แดง','ดำ','ทอง'],(a,b,c)=>({hat:'dhorn',hatc:'#e8dcc0',hatg:a,top:dk(a),arm:a,top2:'#f0c040',pat:'plate',legs:dk(a,.4),legs2:dk(a,.3),boot:'#2a1a1a',wings:'dragon',wc1:a,wc2:dk(a),wc3:'#f0c040',staffT:'torch',orb:'#ff6a2a',wood:'#4a2a1a',aura:'flame'})],
 ['จิ้งจอกเก้าหาง',4,['ส้ม','ขาว','ม่วง'],(a,b,c)=>({hat:'fox',hatc:a,top:'#f8f0e8',arm:'#f8f0e8',top2:a,pat:'kimono',belt:'#c03030',dress:'#f8f0e8',dress2:a,wings:'fire',wc1:a,wc2:dk(a),wc3:'#ffe080',staffT:'feather',orb:a,orb2:'#ffffff',wood:'#c03030',aura:'heart'})],
 ['กวางหิมะ',3,['น้ำตาล','ขาว','ฟ้า'],(a,b,c)=>({hat:'antler',hatc:a,top:lt('#5ab8f0'),arm:'#ffffff',top2:a,pat:'sash',legs:a,legs2:dk(a),boot:'#ffffff',scarf:'#c03030',wings:'crystal',wc1:'#e8f8ff',wc2:'#9ad8ff',wc3:'#ffffff',staffT:'branch',orb:'#ffffff',wood:a,aura:'snow'})],
 ['เอเลี่ยนต่างดาว',3,['เขียว','ม่วง','เงิน'],(a,b,c)=>({hat:'antenna',hatc:a,hatg:'#f0f060',top:'#a8b0c0',arm:'#c8d0e0',top2:a,pat:'plate',legs:'#7a8090',legs2:'#5a6070',boot:a,wings:'mecha',wc1:'#a8b0c0',wc2:'#7a8090',wc3:a,staffT:'key',orb:a,wood:'#a8b0c0',aura:'rainbow'})],
 ['เห็ดน้อย',2,['แดง','น้ำตาล','ม่วง'],(a,b,c)=>({hat:'mush',hatc:a,top:'#f0e0c0',arm:'#f0e0c0',top2:a,pat:'check',legs:'#7a5a3a',legs2:'#5a3a22',boot:'#5a3a22',wings:'leaf',wc1:'#7ac05a',wc2:'#4a8a3a',wc3:'#c0f0a0',staffT:'branch',orb:a,wood:'#6a4a2a',aura:'leaf'})],
 ['ไอดอลดาวรุ่ง',4,['ชมพู','ฟ้า','ม่วง'],(a,b,c)=>({hat:'bow',hatc:a,hatc2:dk(a),top:'#ffffff',arm:'#ffffff',top2:a,pat:'heartp',dress:a,dress2:dk(a,.8),wings:'butterfly',wc1:lt(a),wc2:a,wc3:'#ffffff',staffT:'heart',orb:a,wood:'#ffffff',aura:'music'})],
 ['นักบินฟ้าคราม',3,['น้ำตาล','น้ำเงิน','เขียว'],(a,b,c)=>({hat:'goggles',hatc:'#5a4a3a',hatc2:a,top:a,arm:lt(a),top2:'#f0c040',pat:'vest',shirt:'#f0e8d0',legs:'#5a5a4a',legs2:'#3a3a2a',boot:'#3a2a1a',scarf:'#f0f0f0',wings:'mecha',wc1:'#a8a090',wc2:'#7a7060',wc3:'#f0c040',staffT:'key',orb:'#f0c040',wood:'#7a5a3a',aura:'lightning'})],
 ['ยมทูตกระดูก',4,['ดำ','ม่วง','แดง'],(a,b,c)=>({hat:'',style:'hood',hood:dk(a,.6),hood2:dk(a,.35),top:dk(a,.6),arm:dk(a,.6),top2:'#e8e0d0',pat:'sash',dress:dk(a,.5),dress2:dk(a,.3),wings:'bone',wc1:'#e8e0d0',wc2:'#a8a090',wc3:'#ffffff',staffT:'scythe',orb:a===C('ดำ')?'#7af0c0':a,wood:'#3a2a2a',aura:'shadow'})],
 ['เพลิงนรก',5,['แดง','ส้ม','ม่วง'],(a,b,c)=>({hat:'dhorn',hatc:'#2a1a1a',hatg:a,top:'#2a1a1a',arm:'#3a2a2a',top2:a,pat:'stripe',legs:'#1a1010',legs2:'#100808',boot:a,wings:'fire',wc1:a,wc2:dk(a),wc3:'#ffe080',staffT:'torch',orb:a,wood:'#2a1a1a',aura:'flame'})],
 ['ทะเลลึก',4,['ฟ้า','เขียวมรกต','น้ำเงิน'],(a,b,c)=>({hat:'tiara',hatc:'#f0a0c0',top:a,arm:lt(a),top2:'#f0f0f0',pat:'sash',dress:a,dress2:dk(a),wings:'butterfly',wc1:lt(a),wc2:dk(a),wc3:'#ffffff',staffT:'trident',orb:'#f0f0f0',wood:dk(a),aura:'bubble'})],
 ['ผู้พิทักษ์ป่า',3,['เขียว','น้ำตาล','ทอง'],(a,b,c)=>({hat:'bandana',hatc:a,hatc2:dk(a),top:dk(a),arm:a,top2:'#c8a060',pat:'vest',shirt:'#e0d0b0',legs:'#5a4a3a',legs2:'#3e3228',boot:'#4a2a14',wings:'leaf',wc1:lt(a),wc2:a,wc3:'#f0f0a0',staffT:'branch',orb:'#7af07a',wood:'#6a4a2a',aura:'leaf'})],
 ['จันทราราตรี',4,['น้ำเงิน','ม่วง','ดำ'],(a,b,c)=>({halo:'#e8e8f8',top:a,arm:lt(a),top2:'#e8e8f8',pat:'starp',dress:a,dress2:dk(a),wings:'angel',wc1:dk(a,.8),wc2:dk(a,.5),wc3:'#e8e8f8',staffT:'moon',orb:'#e8e8f8',wood:'#5a5a7a',aura:'star'})],
 ['ดาวตกพันปี',5,['ทอง','ม่วง','ฟ้า'],(a,b,c)=>({hat:'crown',hatc:'#f06af0',top:a,arm:lt(a),top2:'#ffffff',pat:'starp',dress:dk(a,.8),dress2:dk(a,.6),wings:'angel',wc1:lt(a),wc2:a,wc3:'#ffffff',staffT:'star',orb:'#f06af0',wood:'#f0d060',aura:'rainbow'})],
 ['นักดนตรีพเนจร',2,['แดง','เขียว','น้ำเงิน'],(a,b,c)=>({hat:'beret',hatc:a,hatc2:dk(a),top:'#f0e8d0',arm:'#f0e8d0',top2:a,pat:'check',legs:'#3a3a48',legs2:'#24242e',boot:'#3a2a1a',cape:a,cape2:dk(a),staffT:'feather',orb:a,orb2:'#ffffff',wood:'#8a5a32',aura:'music'})],
 ['จอมเวททองคำ',5,['ทอง','ม่วง','แดง'],(a,b,c)=>({hat:'witch',hatc:dk(a,.4),hatc2:a,hatg:a,top:dk(a,.4),arm:dk(a,.5),top2:a,pat:'sash',dress:dk(a,.4),dress2:dk(a,.25),cape:a,cape2:dk(a),staffT:'star',orb:a,wood:a,aura:'gold'})],
 ['เจ้าหญิงกุหลาบ',4,['แดง'],(a)=>({hat:'tiara',hatc:'#e03a5a',top:'#f0a0c0',arm:'#f8d0e0',top2:a,pat:'heartp',dress:'#e8708a',dress2:'#c04a6a',wings:'butterfly',wc1:'#e8506a',wc2:'#8a1a2a',wc3:'#ffd0d8',staffT:'heart',orb:a,wood:'#f0d060',aura:'heart'})],
 ['นักรบไวกิ้ง',3,['น้ำตาล'],(a)=>({hat:'horn',hatc:'#8a8e9e',top:'#6a4a2a',arm:'#a8b0c0',top2:'#c8a060',pat:'plate',legs:'#4a3a2a',legs2:'#2e241a',boot:'#3a2a1a',cape:'#a83a2a',cape2:'#6a1a10',staffT:'torch',orb:'#ff8a2a',wood:'#5a3a1a'})],
 ['ปีศาจราตรี',5,['ดำ'],(a)=>({hat:'dhorn',hatc:'#2a2a34',hatg:'#c03030',top:'#1e1e26',arm:'#2a2a34',top2:'#c03030',pat:'sash',dress:'#1e1e26',dress2:'#101016',wings:'demon',wc1:'#3a2a3a',wc2:'#1a101a',wc3:'#c03030',staffT:'skull',orb:'#c03030',wood:'#2a1a1a',aura:'shadow'})],
 ['นักพรตภูเขา',3,['ขาว'],(a)=>({style:'hood',hood:'#e8e4d8',hood2:'#b8b4a8',top:'#e8e4d8',arm:'#e8e4d8',top2:'#8a6a3a',pat:'kimono',belt:'#8a6a3a',legs:'#c8c4b8',legs2:'#a8a498',boot:'#6a4a2a',cape:'#d8d4c8',cape2:'#a8a498',staffT:'branch',orb:'#7af07a',wood:'#7a5a3a',aura:'leaf'})],
 ['หุ่นกระป๋อง',3,['เงิน'],(a)=>({hat:'helm',hatc:'#c8ccd8',hatc2:'#8a8e9e',hatg:'#f0c040',top:'#a8acb8',arm:'#c8ccd8',top2:'#f0c040',pat:'plate',legs:'#8a8e9e',legs2:'#6a6e7e',boot:'#6a6e7e',wings:'mecha',wc1:'#c8ccd8',wc2:'#8a8e9e',wc3:'#f0c040',staffT:'key',orb:'#f0c040',wood:'#8a8e9e',aura:'lightning'})],
 ['เจ้าแห่งพายุ',5,['น้ำเงิน'],(a)=>({hat:'crown',hatc:'#5ab8f0',top:'#1a2a5a',arm:'#2a4a8a',top2:'#9ad8ff',pat:'stripe',legs:'#1a2a5a',legs2:'#101a3a',boot:'#9ad8ff',wings:'fire',wc1:'#5ab8f0',wc2:'#2a4a9a',wc3:'#e8f8ff',staffT:'trident',orb:'#e8f8ff',wood:'#2a4a8a',aura:'lightning'})],
 ['ตัวตลกคณะละคร',2,['ม่วง'],(a)=>({hat:'bow',hatc:'#e03a3a',hatc2:'#8a1a1a',top:'#f0d050',arm:'#7a4ab8',top2:'#7a4ab8',pat:'check',legs:'#7a4ab8',legs2:'#4a2a7a',boot:'#e03a3a',cape:'#3a9a4a',cape2:'#24602e',staffT:'candy',orb:'#e03030',wood:'#f0f0f0',aura:'rainbow'})],
 ['นักล่าแวมไพร์',4,['ดำ'],(a)=>({hat:'pirate',hatc:'#1a1a22',hatc2:'#c8c8d0',top:'#1e1e2a',arm:'#2a2a38',top2:'#c03030',pat:'suit',legs:'#1a1a22',legs2:'#101016',boot:'#101016',cape:'#8a1a1a',cape2:'#4a0a0a',staffT:'torch',orb:'#7af0ff',wood:'#3a2a2a',aura:'shadow'})],
 ['พ่อมดเฒ่าดวงดาว',4,['น้ำเงิน'],(a)=>({hat:'witch',hatc:'#2a3a7a',hatc2:'#f0d060',hatg:'#f0d060',top:'#2a3a7a',arm:'#3a4a9a',top2:'#f0d060',pat:'starp',dress:'#2a3a7a',dress2:'#1a2450',cape:'#5a3a8a',cape2:'#3a2460',staffT:'moon',orb:'#f0d060',wood:'#7a5a3a',aura:'star'})],
 ['นักผจญภัยทะเลทราย',3,['ทอง'],(a)=>({hat:'bandana',hatc:'#e8d0a0',hatc2:'#c0a070',top:'#c8a060',arm:'#e8d0a0',top2:'#8a3a2a',pat:'vest',shirt:'#f0e8d0',legs:'#a08060',legs2:'#7a6040',boot:'#6a4a2a',scarf:'#8a3a2a',cape:'#e8d0a0',cape2:'#c0a070',staffT:'scythe',orb:'#f0c040',wood:'#7a5a3a',blade:'#f0e0b0',blade2:'#a08040',aura:'gold'})],
 ['ไรเดอร์เพลิงแดง',5,['แดง'],a=>({hat:'visor',hatc:'#c83a3a',hatc2:'#2a2a34',hatg:'#ffe060',top:'#1e1e26',arm:'#c83a3a',top2:'#c83a3a',pat:'rider',legs:'#1e1e26',legs2:'#101016',boot:'#c83a3a',staff:0,aura:'flame'})],
 ['ไรเดอร์สายฟ้า',5,['น้ำเงิน'],a=>({hat:'crest',hatc:'#2a3a7a',hatc2:'#c8ccd8',hatg:'#7af0ff',hatg2:'#f0c040',top:'#c8ccd8',arm:'#2a3a7a',top2:'#2a3a7a',pat:'rider',legs:'#2a3a7a',legs2:'#1a2450',boot:'#c8ccd8',staffT:'sword',orb:'#f0c040',wood:'#2a2a34',aura:'lightning'})],
 ['ไรเดอร์ราตรี',4,['ดำ'],a=>({hat:'visor',hatc:'#24242c',hatc2:'#4a4a58',hatg:'#7af07a',top:'#24242c',arm:'#3a3a48',top2:'#7af07a',pat:'rider',legs:'#24242c',legs2:'#18181e',boot:'#3a3a48',cape:'#24242c',cape2:'#101016',staff:0,aura:'shadow'})],
 ['อัศวินทมิฬ',5,['ดำ'],a=>({hat:'warhelm',hatc:'#2a2a34',hatc2:'#5a5e6e',hatg:'#ff3a3a',top:'#2a2a34',arm:'#4a4e5e',top2:'#8a8e9e',pat:'plate',legs:'#2a2a34',legs2:'#1a1a22',boot:'#4a4e5e',cape:'#5a1a1a',cape2:'#3a0a0a',staffT:'sword',orb:'#8a1a1a',wood:'#1a1a22',aura:'shadow'})],
 ['อัศวินศักดิ์สิทธิ์',4,['ขาว'],a=>({hat:'crest',hatc:'#e8ecf4',hatc2:'#a8b0c0',hatg:'#3ab0f0',top:'#e8ecf4',arm:'#c8ccd8',top2:'#f0c040',pat:'plate',legs:'#a8b0c0',legs2:'#8a8e9e',boot:'#f0c040',cape:'#2a4a9a',cape2:'#1a2a6a',staffT:'sword',orb:'#f0c040',wood:'#7a5a3a',aura:'star'})],
 ['โรนินพเนจร',4,['น้ำเงิน'],a=>({style:'hair',hx:'tail',top:'#2a3a5a',arm:'#3a4a6a',top2:'#c8c0a8',pat:'kimono',belt:'#1a1a1a',hatg:'#c03030',legs:'#1a2030',legs2:'#101420',boot:'#3a2a1a',scarf:'#c03030',staffT:'sword',orb:'#1a1a1a',wood:'#c03030'})],
 ['หน้ากากยักษ์โอนิ',5,['แดง'],a=>({hat:'oni',hatc:'#c03030',hatc2:'#7a1a1a',top:'#1e1e26',arm:'#2a2a34',top2:'#c03030',pat:'kimono',belt:'#c03030',hatg:'#f0c040',legs:'#1e1e26',legs2:'#101016',boot:'#101016',staffT:'club',orb:'#2a2a34',wood:'#3a2a1a',aura:'flame'})],
 ['มือสังหารเงา',4,['ดำ'],a=>({style:'hair',hx:'tail',hat:'mask',hatc:'#1a1a22',top:'#2a2a34',arm:'#3a3a48',top2:'#8a1a1a',pat:'sash',legs:'#1e1e26',legs2:'#101016',boot:'#101016',scarf:'#8a1a1a',cape:'#1e1e26',cape2:'#101016',staffT:'scythe',orb:'#8a1a1a',wood:'#2a2a34',aura:'shadow'})],
 ['หมอโรคระบาด',4,['ดำ'],a=>({hat:'plague',hatc:'#1a1a22',hatc2:'#3a3a48',top:'#24242c',arm:'#24242c',top2:'#5a4a3a',dress:'#24242c',dress2:'#18181e',cape:'#1a1a22',cape2:'#101016',staffT:'lantern',orb:'#7af07a',wood:'#3a2a1a',aura:'shadow'})],
 ['มือปืนคาวบอย',3,['น้ำตาล'],a=>({hat:'cowboy',hatc:'#6a4428',hatc2:'#3a2414',top:'#e8d8b8',arm:'#e8d8b8',top2:'#6a4428',pat:'vest',shirt:'#e8d8b8',legs:'#3a4a6a',legs2:'#2a3650',boot:'#4a2a14',scarf:'#c03030',staff:0,aura:'gold'})],
 ['ซานต้าคลอส',4,['แดง'],a=>({hat:'santa',hatc:'#c83a3a',top:'#c83a3a',arm:'#c83a3a',top2:'#ffffff',pat:'apron2',belt:'#1a1a1a',legs:'#c83a3a',legs2:'#8a1a1a',boot:'#1a1a1a',beard:'#ffffff',staffT:'candy',orb:'#e03030',wood:'#f0f0f0',aura:'snow'})],
 ['เอลฟ์ซานต้า',2,['เขียว'],a=>({hat:'elf',hatc:'#2a8a3a',top:'#2a8a3a',arm:'#3aa04a',top2:'#c83a3a',pat:'stripe',legs:'#c83a3a',legs2:'#8a1a1a',boot:'#2a8a3a',staffT:'candy',orb:'#e03030',wood:'#f0f0f0',aura:'snow'})],
 ['เรนเดียร์จมูกแดง',2,['น้ำตาล'],a=>({hat:'antler',hatc:'#6a4428',nose:'#ff3a3a',top:'#8a5a32',arm:'#8a5a32',top2:'#e8d8b8',legs:'#6a4428',legs2:'#4a2a14',boot:'#3a2414',scarf:'#c83a3a',staff:0,aura:'snow'})],
 ['ผีผ้าปู',3,['ขาว'],a=>({ghost:1,staff:0,aura:'shadow'})],
 ['มัมมี่ฟื้นคืนชีพ',3,['ขาว'],a=>({hat:'bandana',hatc:'#e8e0c8',hatc2:'#c8c0a8',top:'#e8e0c8',arm:'#e8e0c8',pat:'mummyb',legs:'#e8e0c8',legs2:'#c8c0a8',boot:'#c8c0a8',eye:'#ffe060',staffT:'lantern',orb:'#ffe060',wood:'#5a4a3a',aura:'shadow'})],
 ['โครงกระดูกเต้นรำ',3,['ดำ'],a=>({hat:'skullmask',top:'#1a1a22',arm:'#1a1a22',pat:'skel',legs:'#1a1a22',legs2:'#101016',boot:'#f0ece0',staffT:'skull',orb:'#7af0c0',wood:'#f0ece0',aura:'music'})],
 ['แวมไพร์ผู้สูงศักดิ์',5,['แดง'],a=>({style:'hair',hx:'spiky',fang:1,top:'#1e1e2a',arm:'#1e1e2a',top2:'#c03030',pat:'suit',legs:'#1e1e2a',legs2:'#121218',boot:'#101016',cape:'#1a1a22',cape2:'#8a1a1a',collar:'#1a1a22',collar2:'#c03030',staffT:'scythe',orb:'#c03030',wood:'#1a1a22',aura:'shadow'})],
 ['พระธุดงค์',3,['ส้ม'],a=>({style:'bald',hx:'',hair2:'#5a3a2a',top:'#d8801a',arm:'#d8801a',top2:'#b8600a',pat:'jiwon',dress:'#d8801a',dress2:'#b8600a',staffT:'umbrella',orb:'#d8c8a0',orb2:'#b8a880',wood:'#6a4a2a'})],
 ['บาทหลวง',3,['ดำ'],a=>({top:'#1e1e26',arm:'#1e1e26',pat:'cassock',hatg:'#f0c040',dress:'#1e1e26',dress2:'#101016',staffT:'cross',orb:'#f0c040',wood:'#5a3a1a',aura:'star'})],
 ['แม่ชี',3,['ดำ'],a=>({hat:'veil',hatc:'#1e1e26',top:'#1e1e26',arm:'#1e1e26',pat:'cassock',hatg:'#f0c040',dress:'#1e1e26',dress2:'#101016',staffT:'cross',orb:'#f0c040',wood:'#5a3a1a'})],
 ['ยักษ์ทวารบาล',5,['เขียว'],a=>({hat:'chada',skin:'#3a9a5a',fang:1,eye:'#ffe060',glow:1,top:'#c03030',arm:'#3a9a5a',top2:'#f0c040',pat:'thai',legs:'#2a3a7a',legs2:'#1a2450',boot:'#f0c040',staffT:'club',orb:'#f0c040',wood:'#8a5a2a',aura:'gold'})],
 ['นางรำไทย',4,['ทอง'],a=>({hat:'chada',top:'#f0c040',arm:'#f0d080',top2:'#c03030',pat:'thai',dress:'#7a1a2a',dress2:'#f0c040',staffT:'feather',orb:'#f0c040',orb2:'#ffffff',wood:'#c03030',aura:'gold'})],
 ['ซูเปอร์ฮีโร่',4,['น้ำเงิน'],a=>({style:'hair',hx:'',hat:'mask',hatc:'#c03030',top:'#2a4a9a',arm:'#2a4a9a',top2:'#c03030',pat:'emblem',hatg:'#f0d060',legs:'#2a4a9a',legs2:'#1a2a6a',boot:'#c03030',cape:'#c03030',cape2:'#8a1a1a',staff:0,aura:'lightning'})],
 ['นักบินอวกาศ',4,['ขาว'],a=>({hat:'astro',top:'#f0f0f4',arm:'#e0e0e8',pat:'astro',legs:'#e0e0e8',legs2:'#c8c8d0',boot:'#8a8e9e',wings:'mecha',wc1:'#e0e0e8',wc2:'#a8acb8',wc3:'#3ab0f0',staff:0,aura:'star'})],
 ['สาวน้อยเวทมนตร์',4,['ชมพู'],a=>({hat:'bow',hatc:'#f06a9a',hatc2:'#c04a7a',style:'long',hx:'tail',top:'#ffffff',arm:'#ffffff',top2:'#f06a9a',pat:'starp',dress:'#f0a0c0',dress2:'#f06a9a',wings:'angel',wc1:'#ffffff',wc2:'#f0c0d8',wc3:'#f0d060',staffT:'star',orb:'#f06a9a',wood:'#ffffff',aura:'heart'})],
];
const SET_SK=[];TH.forEach(([n,t,cols,fn],i)=>cols.slice(0,1).forEach((cn,j)=>SET_SK.push(S_('st'+i+'_'+j,'set','ชุด'+n,t,Object.assign({hat:'',halo:null,wings:null,cape:null,scarf:null,dress:null,pat:'',ghost:0,fang:0,nose:null,collar:null,beard:null,style:undefined},fn(C(cn),null,null))))));
for(const s of SET_SK)for(const k in s.look)if(s.look[k]===undefined)delete s.look[k];
// --- parts ---
const HEADS=[['cat','หูแมว',1],['bunny','หูกระต่าย',2],['kabuto','หมวกคาบูโตะ',3],['flower','มงกุฎดอกไม้',2],['tiara','ทีอาร่า',3],['pumpkin','หัวฟักทอง',2],['witch','หมวกแม่มด',2],['crown','มงกุฎ',4],['chef','หมวกเชฟ',1],['pirate','หมวกโจรสลัด',2],['santa','หมวกซานต้า',2],['antenna','หนวดเอเลี่ยน',2],['mush','หมวกเห็ด',2],['bow','โบว์ยักษ์',2],['goggles','แว่นนักบิน',2],['antler','เขากวาง',3],['fox','หูจิ้งจอก',3],['dhorn','เขามังกร',4],['beret','เบเร่ต์',1],['cap','หมวกขนนก',2],['helm','หมวกเหล็ก',3],['visor','หมวกไรเดอร์',4],['crest','หมวกไรเดอร์เขาทอง',4],['warhelm','หมวกอัศวินทมิฬ',4],['elf','หมวกเอลฟ์',2],['skullmask','หน้ากากกะโหลก',3],['astro','หมวกอวกาศ',3],['chada','ชฎา',4],['oni','หน้ากากโอนิ',4],['plague','หน้ากากหมอโรคระบาด',3],['cowboy','หมวกคาวบอย',2],['mask','หน้ากากฮีโร่',2],['veil','ผ้าคลุมแม่ชี',2],['horn','เขาไวกิ้ง',2],['bandana','ผ้าโพก',1]];
const HCOL=['x'];const HPICK={cat:'ส้ม',bunny:'ขาว',kabuto:'แดง',flower:'เขียว',tiara:'ฟ้า',pumpkin:'ส้ม',witch:'ม่วง',crown:'แดง',chef:'ขาว',pirate:'ดำ',santa:'แดง',antenna:'เขียว',mush:'แดง',bow:'ชมพู',goggles:'น้ำตาล',antler:'น้ำตาล',fox:'ส้ม',dhorn:'ดำ',beret:'แดง',cap:'น้ำเงิน',helm:'เงิน',horn:'เงิน',bandana:'เขียว',visor:'แดง',crest:'น้ำเงิน',warhelm:'ดำ',elf:'เขียว',skullmask:'ขาว',astro:'ขาว',chada:'ทอง',oni:'แดง',plague:'ดำ',cowboy:'น้ำตาล',mask:'แดง',veil:'ดำ'};
const HEAD_SK=[];HEADS.forEach(([h,n,t],i)=>HCOL.forEach((cn,j)=>{const a=C(HPICK[h]);const nm='';
 HEAD_SK.push(S_('hd'+i+'_'+j,'head',n+(nm?' · '+nm:''),t,{hat:h,hatc:a,hatc2:dk(a),hatg:h==='crown'||h==='kabuto'?'#f0c040':h==='visor'?'#ffe060':h==='warhelm'?'#ff3a3a':lt(a),hatg2:'#f0c040',halo:null}))}));
HEAD_SK.push(S_('hl0','head','วงแหวนเทวดา',4,{hat:'',halo:'#f0d060'}));
const PATS=[['','เสื้อเรียบ',1],['stripe','เสื้อลายขวาง',1],['vest','เสื้อกั๊ก',1],['sash','ชุดสายสะพาย',2],['plate','เกราะไหล่',3],['kimono','กิโมโน',2],['suit','สูท',2],['check','ลายสก็อต',1],['heartp','ลายหัวใจ',2],['starp','ลายดาว',2],['dress','ชุดกระโปรงยาว',3],['rider','ชุดไรเดอร์',4],['mummyb','ผ้าพันมัมมี่',2],['skel','ชุดโครงกระดูก',2],['jiwon','จีวร',3],['cassock','ชุดบาทหลวง',3],['thai','ชุดไทยประดับทอง',4],['emblem','ชุดฮีโร่ติดตรา',3],['astro','ชุดอวกาศ',3]];
const BCOL=['x'];const BPICK={'':['น้ำตาล','ทอง'],stripe:['ขาว','น้ำเงิน'],vest:['น้ำตาล','ทอง'],sash:['ม่วง','ทอง'],plate:['เงิน','ทอง'],kimono:['แดง','ทอง'],suit:['ดำ','แดง'],check:['แดง','ดำ'],heartp:['ขาว','ชมพู'],starp:['น้ำเงิน','ทอง'],dress:['ชมพู','ขาว'],rider:['ดำ','แดง'],mummyb:['ขาว','ขาว'],skel:['ดำ','ขาว'],jiwon:['ส้มจีวร','น้ำตาล'],cassock:['ดำ','ทอง'],thai:['แดง','ทอง'],emblem:['น้ำเงิน','แดง'],astro:['ขาว','เงิน']};
const BODY_SK=[];PATS.forEach(([p,n,t],i)=>BCOL.forEach((cn,j)=>{const a=C(BPICK[p][0]),b=C(BPICK[p][1]);
 BODY_SK.push(S_('bd'+i+'_'+j,'body',n,t,p==='dress'?{pat:'sash',top:a,arm:lt(a),top2:b,dress:a,dress2:dk(a,.8)}:{pat:p,top:a,arm:lt(a),top2:b,belt:dk(a,.4),shirt:'#f0f0f0',dress:null}))}));
const WINGS=[['angel','ปีกเทวดา',4],['demon','ปีกปีศาจ',3],['dragon','ปีกมังกร',4],['butterfly','ปีกผีเสื้อ',3],['fairy','ปีกภูต',2],['crystal','ปีกผลึก',3],['mecha','ปีกจักรกล',4],['fire','ปีกเพลิง',5],['leaf','ปีกใบไม้',2],['bone','ปีกกระดูก',3]];
const WCOL=['x'];const WPICK={angel:'ขาว',demon:'แดง',dragon:'เขียวมรกต',butterfly:'ม่วง',fairy:'ฟ้า',crystal:'ฟ้า',mecha:'เงิน',fire:'ส้ม',leaf:'เขียว',bone:'ขาว'};
const BACK_SK=[];WINGS.forEach(([w,n,t],i)=>WCOL.forEach((cn,j)=>{const a=w==='bone'?'#e8e0d0':C(WPICK[w]);BACK_SK.push(S_('wg'+i+'_'+j,'back',n,t,{wings:w,wc1:w==='angel'||w==='fairy'?lt(a):a,wc2:dk(a),wc3:w==='fire'?'#ffe080':'#ffffff',cape:null}))}));
[['แดง','ผ้าคลุมราชา'],['ดำ','ผ้าคลุมเงา'],['ทอง','ผ้าคลุมทองคำ']].forEach(([cn,nm],j)=>BACK_SK.push(S_('cp'+j,'back',nm,cn==='ทอง'?3:2,{cape:C(cn),cape2:dk(C(cn)),wings:null})));
const WEAP=[['orb','คทาลูกแก้ว',1],['moon','คทาจันทร์เสี้ยว',3],['crystal','คทาคริสตัล',3],['skull','คทากะโหลก',3],['branch','คทากิ่งไม้',1],['star','คทาดาว',4],['scythe','เคียว',4],['trident','ตรีศูล',3],['lantern','ตะเกียงวิญญาณ',3],['umbrella','ร่มกระดาษ',2],['feather','ขนนกยักษ์',3],['candy','ไม้เท้าลูกกวาด',2],['carrot','แครอทวิเศษ',1],['heart','คทาหัวใจ',3],['key','กุญแจยักษ์',3],['fish','ปลาทูน่า',1],['torch','คบเพลิง',2],['sword','ดาบอัศวิน',3],['cross','ไม้กางเขน',3],['club','กระบองยักษ์',4]];
const XCOL=['x'];const XPICK={orb:'ส้ม',moon:'ม่วง',crystal:'ฟ้า',skull:'เขียวมรกต',branch:'เขียว',star:'ทอง',scythe:'แดง',trident:'ฟ้า',lantern:'เขียวมรกต',umbrella:'ชมพู',feather:'ส้ม',candy:'แดง',carrot:'ส้ม',heart:'ชมพู',key:'ทอง',fish:'ฟ้า',torch:'ส้ม',sword:'ทอง',cross:'ทอง',club:'ทอง'};
const WEAP_SK=[];WEAP.forEach(([s,n,t],i)=>XCOL.forEach((cn,j)=>{const a=C(XPICK[s]);WEAP_SK.push(S_('wp'+i+'_'+j,'weapon',n,t,{staffT:s,orb:a,orb2:'#ffffff',wood:s==='scythe'?'#2a2a34':'#7a4a2a',wood2:'#9a6a3a',blade:'#e0e4f0',blade2:dk(a)}))}));
const AURAS=[['sakura','ฝนซากุระ',3],['snow','หิมะโปรย',3],['flame','เปลวเพลิง',4],['star','ละอองดาว',4],['shadow','หมอกเงา',3],['bubble','ฟองสบู่',2],['leaf','ใบไม้ปลิว',2],['heart','หัวใจลอย',3],['music','โน้ตดนตรี',3],['rainbow','สายรุ้ง',5],['lightning','ประกายสายฟ้า',4],['gold','เหรียญทองโปรย',5]];
const AURA_SK=AURAS.map(([a,n,t],i)=>S_('au'+i,'aura',n,t,{aura:a}));
const SKINS=[...SET_SK,...HEAD_SK,...BODY_SK,...BACK_SK,...WEAP_SK,...AURA_SK];
const WCLS=s=>{s=WALIAS[s]||s;const p=(s||'').slice(0,3);return({'sw_':'sword','sp_':'spear','bw_':'bow','mc_':'mace','dg_':'dagger','kt_':'katar','ax_':'axe','hs_':'holy','kn_':'mace','mg_':'staff'})[p]||({trident:'spear',club:'mace',cross:'holy'})[s]||'staff'};
const WJOB={sword:['sword'],spear:['sword'],bow:['archer'],mace:['acol'],holy:['acol'],dagger:['thief'],katar:['thief'],axe:['merch'],staff:['mage']};
const JSETS=[
 ['อัศวินโล่เหล็ก',4,'sword',{hat:'crest',hatc:'#a8b0c0',hatc2:'#6a6e7e',hatg:'#3ab0f0',hatg2:'#f0c040',top:'#a8b0c0',arm:'#c8ccd8',top2:'#c03030',pat:'plate',legs:'#6a6e7e',legs2:'#4a4e5e',boot:'#6a6e7e',cape:'#c03030',cape2:'#8a1a1a',staffT:'sw_long',orb:'#f0c040',wood:'#3a2a1a',shield:'#c8ccd8',shield2:'#c03030'}],
 ['ทหารหอกโรมัน',3,'sword',{hat:'roman',hatc:'#c8a040',hatc2:'#8a6a20',hatg:'#c03030',top:'#a83a2a',arm:'#c8a040',top2:'#c8a040',pat:'plate',legs:'#6a2a1a',legs2:'#4a1a10',boot:'#6a4a2a',cape:'#a83a2a',cape2:'#6a1a10',staffT:'sp_halberd',orb:'#c03030',wood:'#6a4a2a',blade:'#f0e0b0'}],
 ['ดราก้อนไนท์',5,'sword',{hat:'dhorn',hatc:'#e8dcc0',hatg:'#3ac08a',top:'#1e3a2e',arm:'#3ac08a',top2:'#f0c040',pat:'plate',legs:'#1e3a2e',legs2:'#12241c',boot:'#3ac08a',wings:'dragon',wc1:'#2ab08a',wc2:'#1a6a50',wc3:'#f0c040',staffT:'sp_dragon',orb:'#f0c040',wood:'#3a2a1a',blade:'#bfffe8',aura:'flame'}],
 ['อัศวินโลหิต',5,'sword',{hat:'warhelm',hatc:'#5a1a1a',hatc2:'#2a0a0a',hatg:'#ff3a3a',top:'#3a1010',arm:'#5a1a1a',top2:'#c03030',pat:'plate',legs:'#2a0a0a',legs2:'#1a0505',boot:'#5a1a1a',cape:'#2a0a0a',cape2:'#c03030',staffT:'ax_battle',orb:'#c03030',wood:'#2a1a1a',blade:'#e0c8c8',aura:'flame'}],
 ['นักดาบคู่ซากุระ',4,'sword',{style:'hair',hx:'tail',top:'#f8f0f0',arm:'#f8f0f0',top2:'#e06a8a',pat:'kimono',belt:'#2a2a34',hatg:'#f0c040',legs:'#2a2a34',legs2:'#1a1a22',boot:'#2a2a34',scarf:'#e06a8a',staffT:'sw_rapier',orb:'#e06a8a',wood:'#2a2a34',aura:'sakura'}],
 ['พรานป่าลึก',3,'archer',{quiver:'#6a4428',style:'hood',hood:'#2a6a3a',hood2:'#1a4a26',top:'#4a3a24',arm:'#6a5030',top2:'#2a6a3a',pat:'vest',shirt:'#c8b890',legs:'#4a3a24',legs2:'#2e2416',boot:'#3a2414',cape:'#2a6a3a',cape2:'#1a4a26',staffT:'bw_long',orb:'#2a6a3a',wood:'#7a5030',aura:'leaf'}],
 ['ฮันเตอร์เหยี่ยว',4,'archer',{hat:'cap',hatc:'#5a3a1a',hatc2:'#3a2410',hatg:'#f0f0f0',top:'#2a4a6a',arm:'#3a5a7a',top2:'#c8a060',pat:'vest',shirt:'#d8c8a0',legs:'#4a3a2a',legs2:'#2e2416',boot:'#3a2414',bird:'hawk',quiver:'#5a3a1a',staffT:'bw_recurve',orb:'#2a4a6a',wood:'#5a3a1a',aura:'leaf'}],
 ['นักล่าหิมะ',4,'archer',{quiver:'#c8d0e0',quiver2:'#5ab8f0',hat:'fox',hatc:'#f0f0f6',top:'#e8f0f8',arm:'#ffffff',top2:'#5ab8f0',pat:'sash',legs:'#c8d8e8',legs2:'#a8b8c8',boot:'#ffffff',scarf:'#5ab8f0',cape:'#f0f0f6',cape2:'#c8d0e0',staffT:'bw_crystal',orb:'#5ab8f0',wood:'#c8d0e0',aura:'snow'}],
 ['ธนูจันทราเงิน',5,'archer',{style:'long',hx:'',hat:'tiara',hatc:'#bfe8ff',top:'#2a3a6a',arm:'#3a4a8a',top2:'#e8f0ff',pat:'starp',dress:'#2a3a6a',dress2:'#1a2450',moonback:'#e8f0ff',moonback2:'#9ab0d8',quiver:'#c8d0e8',quiver2:'#2a3a6a',staffT:'bw_recurve',orb:'#e8f0ff',wood:'#c8d0e8',aura:'star'}],
 ['นักบวชแสงอรุณ',4,'acol',{sunhalo:'#f0c040',top:'#f8f8f0',arm:'#ffffff',top2:'#f0c040',pat:'cassock',hatg:'#f0c040',dress:'#f8f8f0',dress2:'#d8d0b8',tome:'#f0c040',staffT:'hs_wing',orb:'#f0c040',wood:'#c8a060',aura:'holy'}],
 ['อัศวินศรัทธา',4,'acol',{hat:'crest',hatc:'#f0f0f4',hatc2:'#c8c8d0',hatg:'#f0d060',hatg2:'#f0c040',top:'#f0f0f4',arm:'#c8ccd8',top2:'#f0c040',pat:'plate',legs:'#c8ccd8',legs2:'#a8acb8',boot:'#f0c040',cape:'#f0f0f4',cape2:'#c8c8d0',staffT:'mc_star',orb:'#f0c040',wood:'#7a5a3a',shield:'#f0f0f4',shield2:'#f0c040'}],
 ['นักบุญแห่งไพร',3,'acol',{hat:'flower',style:'long',hx:'bun',top:'#e8f4e0',arm:'#ffffff',top2:'#5ab04a',pat:'sash',dress:'#e8f4e0',dress2:'#a8d098',staffT:'hs_lotus',orb:'#5ab04a',wood:'#7a5a3a',tome:'#5ab04a',aura:'leaf'}],
 ['นักฆ่าใบมีดคู่',5,'thief',{style:'hair',hx:'spiky',hat:'mask',hatc:'#5a2a8a',top:'#2a1a3a',arm:'#3a2a4a',top2:'#c070f0',pat:'sash',legs:'#1e1428',legs2:'#120c18',boot:'#1e1428',scarf:'#c070f0',cape:'#1e1428',cape2:'#120c18',staffT:'kt_claw',orb:'#c070f0',wood:'#2a2a34',blade:'#e0d0ff',aura:'shadow'}],
 ['จอมโจรราตรี',4,'thief',{style:'hood',hood:'#24242c',hood2:'#101016',top:'#2a2a34',arm:'#3a3a48',top2:'#c8a040',pat:'vest',shirt:'#4a4a58',legs:'#24242c',legs2:'#18181e',boot:'#3a2414',scarf:'#c8a040',cape:'#1a1a22',cape2:'#c8a040',staffT:'dg_kunai',orb:'#c8a040',wood:'#24242c',blade:'#e8ecf4',aura:'gold'}],
 ['นักฆ่าดอกพุดตาน',4,'thief',{style:'long',hx:'bun',hat:'mask',hatc:'#c03030',top:'#f0f0f4',arm:'#f0f0f4',top2:'#c03030',pat:'kimono',belt:'#1a1a22',hatg:'#c03030',legs:'#1a1a22',legs2:'#101016',boot:'#1a1a22',scarf:'#c03030',wings:'butterfly',wc1:'#f8f8ff',wc2:'#c03030',wc3:'#ffd0d8',staffT:'kt_jamadhar',orb:'#c03030',wood:'#1a1a22',blade:'#f0f0f8',aura:'sakura'}],
 ['ช่างตีเหล็กเตาหลวง',4,'merch',{hat:'goggles',hatc:'#5a4a3a',hatc2:'#8a2a1a',top:'#3a2a24',arm:'#c8a080',top2:'#8a3a1a',pat:'apron2',legs:'#3c4a6a',legs2:'#2c3650',boot:'#3a2618',scarf:'#8a2a1a',staffT:'ax_hammer',orb:'#5a5e6e',wood:'#6a4a2a',blade:'#ffb43a',aura:'flame'}],
 ['พ่อค้าเร่ทะเลทราย',3,'merch',{hat:'bandana',hatc:'#e8d0a0',hatc2:'#2a6a8a',top:'#c8a060',arm:'#e8d8b0',top2:'#2a6a8a',pat:'sash',legs:'#8a6a40',legs2:'#5a4a2a',boot:'#5a3a1a',scarf:'#2a6a8a',pack:'#8a5a2a',pack2:'#5a3a1a',staffT:'ax_tomahawk',orb:'#f0c040',wood:'#7a5a3a',blade:'#f0e0a0',aura:'gold'}],
 ['คนงานเหมืองทอง',3,'merch',{hat:'helm',lamp:1,hatc:'#f0c040',hatc2:'#c09020',hatg:'#ffffff',top:'#6a4a2a',arm:'#8a6a4a',top2:'#c03030',pat:'check',legs:'#3a4a6a',legs2:'#2a3650',boot:'#3a2414',staffT:'ax_pick',orb:'#8a8e9e',wood:'#8a5a2a',blade:'#a8acb8',aura:'gold'}],
 ['เศรษฐีเมืองทอง',5,'merch',{hat:'crown',hatc:'#3ac08a',top:'#f0c040',arm:'#f0d080',top2:'#ffffff',pat:'suit',legs:'#c09020',legs2:'#8a6a10',boot:'#ffffff',cape:'#8a1a2a',cape2:'#5a0a1a',staffT:'ax_battle',orb:'#f0c040',wood:'#f0c040',blade:'#fff0a0',aura:'gold'}],
 ['ราชาโจรเงาเพลิง',5,'thief',{style:'hair',hx:'spiky',hair:'#e04a2a',hairD:'#8a2a10',hat:'oni',hatc:'#1a1010',hatc2:'#3a1a1a',top:'#2a1414',arm:'#3a1a1a',top2:'#ff6a2a',pat:'sash',legs:'#1a1010',legs2:'#0a0505',boot:'#3a1a1a',scarf:'#ff6a2a',wings:'demon',wc1:'#4a1a1a',wc2:'#1a0a0a',wc3:'#ff6a2a',staffT:'kt_katar',orb:'#ff6a2a',wood:'#1a1010',blade:'#ffd0a0',aura:'flame'}],
 ['นินจาสายลม',4,'thief',{hat:'bandana',hatc:'#2a6a5a',hatc2:'#1a4a3a',top:'#24343a',arm:'#2a4a44',top2:'#7ae0c0',pat:'sash',legs:'#1a2a2a',legs2:'#101a1a',boot:'#1a2a2a',scarf:'#7ae0c0',cape:'#2a6a5a',cape2:'#1a4a3a',staffT:'dg_sai',orb:'#7ae0c0',wood:'#1a2a2a',blade:'#e0fff4',aura:'leaf'}],
 ['ราชันย์ช่างตีเหล็ก',5,'merch',{hat:'warhelm',hatc:'#c09020',hatc2:'#8a6a10',hatg:'#ff6a2a',top:'#5a3a1a',arm:'#c09020',top2:'#ff6a2a',pat:'plate',legs:'#3a2a1a',legs2:'#24180c',boot:'#c09020',wings:'fire',wc1:'#ff8a2a',wc2:'#a83a10',wc3:'#ffe080',staffT:'ax_hammer',orb:'#c09020',wood:'#4a2a1a',blade:'#ff6a2a',aura:'flame'}],
 ['กัปตันเรือสินค้า',4,'merch',{hat:'pirate',hatc:'#3a2414',hatc2:'#f0c040',top:'#8a2a1a',arm:'#a83a2a',top2:'#f0c040',pat:'vest',shirt:'#f0e8d0',legs:'#3a2a1a',legs2:'#24180c',boot:'#2a1a10',scarf:'#f0c040',bird:'parrot',cape:'#3a2414',cape2:'#1a1008',staffT:'sw_cutlass',orb:'#3a2414',wood:'#5a3a1a',blade:'#c8ccd8',aura:'gold'}],
 ['ราชินีใบเมเปิล',5,'archer',{hat:'flower',style:'long',hx:'',top:'#a83a1a',arm:'#c85a2a',top2:'#f0c040',pat:'sash',dress:'#8a2a14',dress2:'#5a1a0a',wings:'leaf',wc1:'#e86a2a',wc2:'#a83a14',wc3:'#f0d060',quiver:'#5a3a1a',staffT:'bw_long',orb:'#f0c040',wood:'#6a3a1a',aura:'leaf'}],
 ['นักล่ามังกร',5,'archer',{hat:'dskull',hatg:'#ff4a2a',top:'#3a1a1a',arm:'#6a3a2a',top2:'#c03030',pat:'vest',shirt:'#8a5a3a',legs:'#3a2a1a',legs2:'#24180c',boot:'#3a2a1a',cape:'#5a2a1a',cape2:'#3a1a0a',quiver:'#3a1a1a',quiver2:'#c03030',staffT:'bw_dragon',orb:'#c03030',wood:'#ece4d0',aura:'flame'}],
 ['อาร์คบิชอป',5,'acol',{hat:'mitre',hatc:'#f4f4f4',hatc2:'#f0c040',hatg:'#f0c040',top:'#f4f4f4',arm:'#ffffff',top2:'#f0c040',pat:'cassock',dress:'#f4f4f4',dress2:'#d8d0b8',cape:'#c03030',cape2:'#8a1a1a',staffT:'hs_sun',orb:'#f0c040',wood:'#f0c040',aura:'holy'}],
 ['แม่ทัพแสง',5,'acol',{hat:'crest',hatc:'#f0d060',hatc2:'#c09020',hatg:'#ffffff',hatg2:'#ffffff',top:'#f0d060',arm:'#fff0a0',top2:'#ffffff',pat:'plate',legs:'#c09020',legs2:'#8a6a10',boot:'#ffffff',wings:'angel',wc1:'#fff8d0',wc2:'#f0d060',wc3:'#ffffff',staffT:'mc_maul',orb:'#ffffff',wood:'#f0d060',shield:'#f0d060',shield2:'#ffffff',aura:'star'}],
 ['จอมเวทดาวตก',5,'mage',{hat:'wizhat',hatc:'#1a2a6a',hatc2:'#f0d060',top:'#1a2a6a',arm:'#2a3a8a',top2:'#f0d060',pat:'starp',dress:'#1a2a6a',dress2:'#101a4a',cape:'#3a2a7a',cape2:'#24185a',beard:'#e8e8f0',staffT:'star',orb:'#f0d060',wood:'#6a4a2a',aura:'star'}],
 ['ปราชญ์ธาตุ',5,'mage',{hat:'circlet',hatc:'#3ab08a',hatg:'#f0c040',style:'long',hx:'',top:'#e8f0e8',arm:'#ffffff',top2:'#3ab08a',pat:'sash',dress:'#e8f0e8',dress2:'#a8c8b8',orbs4:1,staffT:'mg_book',orb:'#3ab08a',wood:'#5a2a1a',aura:'rainbow'}],
 ['จอมคำสาป',5,'mage',{style:'hood',hood:'#2a1a3a',hood2:'#120a1a',eye:'#c070f0',glow:1,top:'#2a1a3a',arm:'#3a2a4a',top2:'#c070f0',pat:'sash',dress:'#1e1228',dress2:'#120a1a',chains:1,skulls:'#c070f0',cape:'#1e1228',cape2:'#5a2a7a',staffT:'mg_cursed',orb:'#c070f0',wood:'#2a1a2a',aura:'shadow'}],
 ['นักเวทกาลเวลา',4,'mage',{hat:'circlet',hatc:'#f0c040',hatg:'#c8ccd8',style:'hair',hx:'tail',top:'#3a3a5a',arm:'#4a4a6a',top2:'#f0c040',pat:'suit',legs:'#2a2a40',legs2:'#1a1a2a',boot:'#c8a040',clock:'#c8a040',clock2:'#f0f0f0',cape:'#5a4a8a',cape2:'#3a2a6a',staffT:'mg_hourglass',orb:'#f0c040',wood:'#3a2a4a',aura:'star'}],
 ['นักพรตหมัดมังกร',4,'acol',{style:'bald',hx:'',hair2:'#3a2a20',hat:'headband',hatc:'#c03030',hatg:'#f0c040',top:'#f0ece0',arm:'#f0ece0',top2:'#1a1a1a',pat:'gi',legs:'#f0ece0',legs2:'#c8c4b8',boot:'#3a2a1a',beads:'#6a3a1a',staffT:'kn_fist',orb:'#c03030',blade:'#f0d060',aura:'flame'}],
 ['นักไล่ผีพเนจร',4,'acol',{hat:'kasa',top:'#2a2a3a',arm:'#3a3a4a',top2:'#c03030',pat:'talisman',dress:'#2a2a3a',dress2:'#1a1a2a',ofuda:1,beads:'#3a2a1a',staffT:'hs_bell',orb:'#c8a040',wood:'#5a3a1a',aura:'holy'}],
 ['นักบวชบัวทอง',3,'acol',{hat:'circlet',hatc:'#f0a0c0',hatg:'#f0c040',style:'long',hx:'bun',top:'#f8f0e0',arm:'#ffffff',top2:'#f0c040',pat:'sash',dress:'#f8f0e0',dress2:'#e0d0b0',staffT:'hs_lotus',orb:'#f0a0c0',wood:'#4a9a3a',aura:'sakura'}],
];
const JW=[
 ['sw_long','ดาบอัศวิน','#f0c040','#3a2a1a','#d8dce8',2,['sword']],['sw_great','ดาบใหญ่สองมือ','#5a5e6e','#2a1a1a','#c8ccd8',4,['sword']],['sw_katana','คาตานะ','#c03030','#1a1a22','#e8ecf4',4,['sword']],
 ['sw_flame','ดาบเพลิงคลื่น','#ff6a2a','#2a1a1a','#ffc8a0',5,['sword']],['sw_rapier','ดาบเรเปียร์','#f0c040','#3a2a1a','#e8ecf4',3,['sword']],['sw_crystal','ดาบผลึก','#5ab8f0','#c8d8f0','#e8f8ff',4,['sword']],
 ['sw_bone','ดาบกระดูก','#c03030','#2a1a1a','#ece4d0',3,['sword','thief']],['sw_cutlass','ดาบโค้งโจรสลัด','#f0c040','#3a2414','#d8dce8',3,['thief','merch']],['sw_cleaver','มีดปังตอยักษ์','#8a5a2a','#5a3a1a','#c8ccd8',2,['merch']],
 ['sp_spear','หอกทหาร','#c03030','#6a4a2a','#d8dce8',2,['sword']],['sp_halberd','ง้าวขวาน','#3a3a48','#4a3a2a','#c8ccd8',3,['sword']],['sp_glaive','ทวนใบโค้ง','#2a4a9a','#2a2a34','#e8ecf4',3,['sword']],
 ['sp_lance','ทวนอัศวินม้า','#f0c040','#8a5a2a','#e8ecf4',3,['sword']],['sp_dragon','หอกหัวมังกร','#2ab08a','#2a1a1a','#bfffe8',5,['sword']],['sp_trident','ตรีศูล','#5ab8f0','#2a4a6a','#e8f8ff',3,['sword']],
 ['bw_long','ธนูยาว','#c03030','#8a5a2a',null,1,['archer']],['bw_recurve','ธนูโค้งกลับ','#f0c040','#3a2414',null,3,['archer']],['bw_cross','หน้าไม้','#5a5e6e','#6a4428',null,3,['archer','thief']],
 ['bw_bone','ธนูกระดูก','#a89c80','#ece4d0',null,3,['archer']],['bw_crystal','ธนูผลึกน้ำแข็ง','#7fc8ff','#c8d8f0',null,4,['archer']],['bw_dragon','ธนูปีกมังกร','#c03030','#3a1a1a',null,5,['archer']],
 ['mc_mace','คทาหัวหนาม','#f0c040','#7a5a3a','#fff0a0',2,['acol']],['mc_star','ลูกตุ้มเหล็ก','#3a3a48','#5a3a1a','#8a8e9e',3,['acol','merch']],['mc_scepter','คทาปีกเทพ','#f0c040','#f0e0a0','#ffffff',4,['acol']],
 ['mc_maul','ค้อนศักดิ์สิทธิ์','#f0c040','#7a5a3a','#f4f4f4',4,['acol']],['mc_bell','คทาระฆัง','#c03030','#c8a060','#f0c040',3,['acol']],
 ['dg_dagger','มีดสั้นคู่','#7a4a2a','#3a2414','#d8dce8',1,['thief','mage','archer']],['dg_kunai','คุไนคู่','#2a2a34','#1a1a22','#c8ccd8',3,['thief']],['dg_karambit','มีดคารัมบิตคู่','#c03030','#1a1a22','#e8ecf4',4,['thief']],['dg_sai','ไซคู่','#c8a040','#3a2a1a','#e8ecf4',3,['thief']],
 ['kt_katar','คาตาร์','#5a4a6a','#2a2a34','#c8ccd8',3,['thief']],['kt_claw','กรงเล็บเงา','#3a2a4a','#1a1a22','#e0d0ff',4,['thief']],['kt_jamadhar','ใบมีดชฎาธาร','#f0c040','#5a3a1a','#fff0a0',4,['thief']],
 ['mg_book','คัมภีร์ลอยฟ้า','#5ab8f0','#5a2a1a','#ffffff',3,['mage']],['mg_hourglass','คทานาฬิกาทราย','#f0c040','#3a2a4a','#ffffff',4,['mage']],['mg_cursed','คทาคำสาปกะโหลก','#c070f0','#2a1a2a','#ffffff',4,['mage']],
 ['hs_wing','ไม้เท้าปีกนกศักดิ์สิทธิ์','#5ab8f0','#f0e0a0','#ffffff',3,['acol']],['hs_bell','ไม้เท้ากระดิ่งธุดงค์','#c8a040','#6a4a2a','#ffffff',3,['acol']],['hs_sun','ไม้เท้าตะวัน','#f0c040','#c8a060','#ffffff',4,['acol']],
 ['hs_lotus','ไม้เท้าบัวบาน','#f0a0c0','#4a9a3a','#ffffff',3,['acol']],['kn_fist','สนับมือนักพรต','#c03030','#3a2a1a','#f0d060',3,['acol']],['kn_fist','สนับมือมังกรทอง','#f0c040','#3a2a1a','#ffffff',4,['acol']],
 ['ax_axe','ขวานสองคม','#7a4a2a','#6a4a2a','#a8acb8',2,['merch']],['ax_battle','ขวานศึกจันทร์เสี้ยว','#5a3a1a','#3a2a1a','#e8ecf4',4,['merch']],['ax_tomahawk','ขวานโทมาฮอว์ก','#6a4428','#7a5030','#c8ccd8',2,['merch']],
 ['ax_hammer','ค้อนช่างเหล็ก','#5a5e6e','#6a4a2a','#ffb43a',3,['merch']],['ax_pick','จอบขุดแร่','#8a8e9e','#8a5a2a','#a8acb8',2,['merch']],
];

