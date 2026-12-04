// ===== icon renderer v3: 64px material shading (metal/gold/gem/wood/leather/cloth/glass/bone) =====
const IC3={};
function icRGB(h){const m=/rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(h);if(m)return[+m[1],+m[2],+m[3]];h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]}
