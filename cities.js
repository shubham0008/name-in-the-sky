// Ten cities, drawn by code in the same flat style as the home town.
// Landmarks use the origin at the middle of their base, with up as negative.
const CITY=(()=>{
const BASE='#2a3f57',DARK='#0b1828',WALL=733;
const n=v=>Math.round(v*100)/100;
const r=(x,y,w,h,f,o=1)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${f}"${o<1?` opacity="${o}"`:''}/>`;
const p=(d,f,o=1)=>`<path d="${d}" fill="${f}"${o<1?` opacity="${o}"`:''}/>`;
const s=(d,c,w=1,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o<1?` opacity="${o}"`:''}/>`;
const c=(x,y,q,f,o=1)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(q)}" fill="${f}"${o<1?` opacity="${o}"`:''}/>`;
const at=(x,y,k,inner)=>`<g transform="translate(${n(x)} ${n(y)}) scale(${k})">${inner}</g>`;
const on=inner=>`<g class="far">${inner}</g>`; // seen only once the town is lit
const q=(x,y,w,h)=>`M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`;
const arch=(x,y,w,h)=>`M${n(x-w/2)} ${n(y)}V${n(y-h*.6)}Q${n(x-w/2)} ${n(y-h*.86)} ${n(x)} ${n(y-h)}Q${n(x+w/2)} ${n(y-h*.86)} ${n(x+w/2)} ${n(y-h*.6)}V${n(y)}z`;
const round=(x,y,w,h)=>`M${n(x-w/2)} ${n(y)}V${n(y-h+w/2)}A${n(w/2)} ${n(w/2)} 0 0 1 ${n(x+w/2)} ${n(y-h+w/2)}V${n(y)}z`;
const dome=(x,y,a,h)=>`M${n(x-a)} ${n(y)}C${n(x-a*1.35)} ${n(y-h*.5)} ${n(x-a*.5)} ${n(y-h*.78)} ${n(x)} ${n(y-h)}C${n(x+a*.5)} ${n(y-h*.78)} ${n(x+a*1.35)} ${n(y-h*.5)} ${n(x+a)} ${n(y)}z`;
const each=(a,f)=>a.map(f).join('');
const run=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join('');
// body in the dark, then floodlit, then recesses, then small lights
const mark=(d,{shade='',glow='',base=BASE,flood='flood'}={})=>p(d,base)+on(p(d,`url(#${flood})`))+shade+(glow?on(glow):'');
const warm='#ffd27a',cream='#fff0c4',ice='#a9e0ff';

const L={
 gateway:()=>mark(q(-60,-58,120,58)+q(-63,-63,126,6)+q(-32,-86,64,86)+q(-35,-91,70,6)+each([-29,29],x=>q(x-4.5,-110,9,20)+q(x-6,-111,12,2.5)+dome(x,-111,5,10))+each([-11,11],x=>q(x-3,-102,6,12)+dome(x,-102,4,8)),
  {shade:p(arch(0,0,31,66)+arch(-46,0,18,40)+arch(46,0,18,40),DARK)+s('M-32 -70H32M-60 -47H-32M32 -47H60',DARK,1.2,.6),glow:p(arch(0,0,31,66),warm,.22)+run(7,i=>p(arch(-24+i*8,-73,4,8),cream,.85))+each([-46,46],x=>p(arch(x,0,18,40),warm,.3))}),
 sealink:()=>{const top=-168,deck=-30,cab=run(13,i=>`M0 ${top+8+i*4.6}L${-14-i*9.4} ${deck}M0 ${top+8+i*4.6}L${14+i*9.4} ${deck}`);
  return s(cab,'#4b6076',.55,.9)+on(s(cab,cream,.55,.75))+mark(`M-19 0L-3.5 -100V${top}H3.5V-100L19 0H13L0 -86L-13 0z`+q(-150,deck,300,5))+on(run(20,i=>c(-143+i*15,deck-1.5,1.3,warm)))},
 indiagate:()=>mark(q(-37,-92,74,92)+q(-41,-98,82,7)+q(-31,-110,62,12)+q(-24,-116,48,6)+`M-13 -116Q0 -126 13 -116z`+q(-42,-5,84,5),
  {shade:p(round(0,0,32,75),DARK)+s('M-37 -60H-16M16 -60H37M-37 -30H-16M16 -30H37',DARK,1,.6)+p(round(-27,-34,8,20)+round(27,-34,8,20),DARK,.55),glow:p(round(0,0,32,75),'#ff9d3c',.32)+r(-15,-106.5,30,3.4,cream,.9)}),
 qutub:()=>{const t=[[0,11.5,9.4,58],[58,8.8,7.2,40],[98,6.8,5.6,29],[127,5.2,4.4,22],[149,4,3.2,19]];
  return mark(t.map(([y,a,b,h])=>`M${-a} ${-y}L${-b} ${-y-h}H${b}L${a} ${-y}z`+q(-b-2.6,-y-h-1.5,2*b+5.2,3.4)).join('')+dome(0,-169,2.4,5)+q(-15,-4,30,4),
  {shade:t.map(([y,a,b,h])=>s(`M${-a*.5} ${-y-2}L${-b*.5} ${-y-h+3}M0 ${-y-2}V${-y-h+3}M${a*.5} ${-y-2}L${b*.5} ${-y-h+3}`,DARK,.9,.5)).join('')})},
 vidhana:()=>mark(q(-74,-46,148,46)+q(-77,-50,154,5)+q(-28,-64,56,64)+q(-31,-68,62,5)+q(-14,-82,28,15)+dome(0,-81,14,22)+q(-1,-112,2,12)+each([-67,-40,40,67],x=>q(x-5,-58,10,9)+dome(x,-57,5.5,10))+q(-84,-6,168,6),
  {shade:run(6,i=>r(-24+i*8.6,-58,4.6,50,DARK,.8)),glow:run(6,i=>r(-24+i*8.6,-58,4.6,50,'#ff9d3c',.4))+each([-38,-20],y=>run(5,i=>p(round(-68+i*8.6,y,4.6,11),cream,.85)+p(round(33.5+i*8.6,y,4.6,11),cream,.85)))+run(5,i=>p(arch(-10+i*5,-70,2.6,8),cream,.9))}),
 howrah:()=>{const y=x=>{const a=Math.abs(x);return a>122?-132+(a-122)*1.45:-66-66*Math.pow(a/122,1.7)},xs=Array.from({length:29},(_,i)=>-196+i*14),D=-34;
  const chord='M'+Array.from({length:99},(_,i)=>{const x=-196+i*4;return n(x)+' '+n(Math.min(D-4,y(x)))}).join('L');
  const web=xs.map((x,i)=>`M${x} ${D}V${n(Math.min(D-4,y(x)))}`+(i<28?(i%2?`M${x} ${D}L${x+14} ${n(Math.min(D-4,y(x+14)))}`:`M${x} ${n(Math.min(D-4,y(x)))}L${x+14} ${D}`):'')).join('');
  const legs=each([-122,122],x=>q(x-6,-134,3.4,134)+q(x+2.6,-134,3.4,134)+q(x-8,-137,16,4)),x=each([-122,122],a=>run(6,i=>`M${a-5} ${-i*21}L${a+5} ${-21-i*21}M${a+5} ${-i*21}L${a-5} ${-21-i*21}`));
  return s(web,'#3a4f66',1.1)+s(chord,'#3a4f66',2.8)+s(x,'#3a4f66',1.2)+on(s(web,'#ffb45a',1,.8)+s(chord,'#ffc878',2.4)+s(x,'#ffb45a',1.1,.9))+mark(legs+q(-200,D-1,400,6))+on(run(28,i=>c(-190+i*14,D-2.5,1.4,cream)))},
 charminar:()=>{const m=(x,w,h)=>q(x-w/2,-h,w,h)+q(x-w/2-2.6,-42,w+5.2,3)+q(x-w/2-2.6,-74,w+5.2,3)+q(x-w/2-2.6,-h+15,w+5.2,3)+dome(x,-h,w*.56,w*1.35)+q(x-.6,-h-w*1.35-5,1.2,6);
  return mark(m(-21,6.5,114)+m(21,6.5,114)+q(-32,-68,64,68)+q(-35,-72,70,5)+q(-29,-86,58,15)+q(-31,-89,62,4)+m(-37,10,124)+m(37,10,124)+q(-46,-4,92,4),
  {shade:p(arch(0,0,34,52),DARK)+run(7,i=>p(arch(-24+i*8,-73,5,10),DARK,.8)),glow:p(arch(0,0,34,52),'#ff9d3c',.38)+run(7,i=>p(arch(-24+i*8,-73,5,10),cream,.95))+c(0,-60,3.2,cream)})},
 hawamahal:()=>{const rows=[[9,0],[9,22],[7,44],[5,65],[3,85]],W=14.4;let d='',sh='',gl='';
  for(const [k,y] of rows)for(let i=0;i<k;i++){const x=(i-(k-1)/2)*W,h=y===0||y===22?22:20.5;d+=q(x-W/2-.2,-y-h,W+.4,h)+`M${n(x-W/2+1)} ${-y-h}Q${n(x)} ${-y-h-7} ${n(x+W/2-1)} ${-y-h}z`;if(y>=44||i%2===0)d+=q(x-.5,-y-h-6,1,4);
   sh+=p(arch(x-2.9,-y-4,4,12)+arch(x+2.9,-y-4,4,12),'#2a1822',.85)+s(`M${n(x-W/2)} ${-y}V${-y-h}`,'#2a1822',.7,.5);if((i*7+y)%3)gl+=p(arch(x-2.9,-y-4,4,12)+arch(x+2.9,-y-4,4,12),i%2?cream:warm,.95)}
  return mark(d,{shade:sh,glow:gl,base:'#5b3c4a',flood:'rose'})},
 chhatri:()=>mark(q(-34,-34,68,34)+q(-37,-38,74,5)+each([-20,-7,7,20],x=>q(x-1.5,-66,3,30))+q(-27,-70,54,4.5)+dome(0,-69,17,25)+q(-.8,-101,1.6,9)+each([-31,31],x=>q(x-5,-46,10,9)+dome(x,-46,5.5,9)),
  {shade:run(4,i=>p(arch(-24+i*16,0,10,25),'#2a1822',.85)),glow:run(4,i=>p(arch(-24+i*16,0,10,25),warm,.75))+r(-17,-65,34,27,'#ff9d3c',.3),base:'#5b3c4a',flood:'rose'}),
 burjkhalifa:()=>mark('M-19 0V-44H-15.5V-80H-12V-110H-8.5V-138H-5.5V-162H-2.8V-181L-.7 -188L0 -212L.7 -188L2.8 -175V-150H5.5V-125H8.5V-95H12V-62H15.5V-28H19V0z',
  {shade:s('M-8.5 0V-108M8.5 0V-92M0 0V-176',DARK,.9,.55),glow:run(30,i=>{const y=-6-i*5.7,w=y>-44?17:y>-80?13:y>-110?10:y>-138?7:4;return s(`M${-w} ${n(y)}H${w-3}`,i%3?ice:cream,.8,.6)})+c(0,-212,1.8,'#fff')}),
 burjalarab:()=>mark('M-6 0V-134H-3V-128C26 -112 42 -62 41 0z'+q(-24,-3,72,3)+'M14 -112h20v2.4h-20z',
  {shade:s('M-3 0V-128',DARK,1.4,.6),glow:run(12,i=>{const y=-9-i*9.4;return s(`M1 ${n(y)}Q${n(20+y*.09)} ${n(y-4)} ${n(38-Math.pow(-y/128,2.2)*38)} ${n(y+1)}`,i%2?ice:cream,1.1,.8)})+c(-4.5,-135,1.6,'#fff')}),
 bigben:()=>mark(q(-12.5,-118,25,118)+q(-15.5,-148,31,31)+q(-12.5,-157,25,10)+'M-15 -157L-6.5 -177H6.5L15 -157z'+q(-5,-184,10,8)+'M-6.5 -184L0 -207L6.5 -184z'+q(12,-42,104,42)+run(9,i=>`M${17+i*12} -42L${19.5+i*12} -53L${22+i*12} -42z`),
  {shade:s('M-6 -4V-112M0 -4V-112M6 -4V-112',DARK,1.2,.5),glow:c(0,-132.5,11,cream)+s('M0 -132.5V-140.5M0 -132.5L5.5 -129.5',DARK,1.3)+run(4,i=>p(arch(-8+i*5.4,-148.5,3,7),warm))+each([-32,-14],y=>run(12,i=>p(arch(20+i*8,y,3.6,11),i%4?warm:cream,.9)))}),
 londoneye:()=>{const R=54,y=-66,sp=run(28,i=>{const a=i*Math.PI/14;return `M0 ${y}L${n(Math.cos(a)*R)} ${n(y+Math.sin(a)*R)}`}),ring=`M${-R} ${y}a${R} ${R} 0 1 0 ${2*R} 0a${R} ${R} 0 1 0 ${-2*R} 0`;
  return s(sp,'#50657c',.5,.8)+s(ring,'#50657c',2.6)+s(`M0 ${y}L-22 0M0 ${y}L22 0`,'#3a4f66',3)+on(s(sp,ice,.45,.45)+s(ring,'#7fc4ff',2.2))+c(0,y,4,BASE)+on(run(28,i=>{const a=i*Math.PI/14;return c(Math.cos(a)*(R+3.4),y+Math.sin(a)*(R+3.4),1.9,i%2?cream:ice)}))},
 empire:()=>mark(q(-31,-46,62,46)+q(-24,-88,48,88)+q(-17,-146,34,146)+q(-12.5,-158,25,12)+q(-8,-168,16,10)+'M-4 -168L-1.4 -182V-208H1.4V-182L4 -168z',
  {shade:s('M-9 -90V-144M0 -90V-144M9 -90V-144',DARK,1,.45),glow:run(16,j=>run(j>9?6:8,i=>(i*5+j*3)%4?r((j>9?-14:-20)+i*(j>9?5:5.4),-140+ (15-j)*8.4,2.2,4,(i+j)%3?warm:cream,.9):''))+r(-12.5,-158,25,12,'#fff3cf',.75)+r(-8,-168,16,10,'#fff3cf',.9)+c(0,-208,1.8,'#ff7a66')}),
 chrysler:()=>mark(q(-22,-58,44,58)+q(-15,-116,30,116)+'M-15 -116C-14 -142 -6 -154 0 -168C6 -154 14 -142 15 -116z'+'M-1.6 -160L0 -198L1.6 -160z',
  {shade:s('M-5 -4V-112M5 -4V-112',DARK,1,.45),glow:[[13,-118],[10.5,-128],[7.5,-138],[4.5,-148]].map(([w,y])=>s(`M${-w} ${y}Q0 ${y-w*1.5} ${w} ${y}`,cream,1.5)).join('')+run(11,j=>run(5,i=>(i*3+j)%4?r(-12+i*5.2,-108+j*9.4,2.3,4.4,(i+j)%3?warm:ice,.9):''))}),
 marina:()=>mark(each([-52,0,52],x=>`M${x-17} 0L${x-10} -96H${x+10}L${x+17} 0H${x+5}L${x} -52L${x-5} 0z`)+'M-86 -110Q-74 -96 -50 -96H60Q80 -97 92 -110Q40 -104 -86 -110z'+run(13,i=>`M${-60+i*11} -106a3 4 0 0 1 6 0z`),
  {glow:each([-52,0,52],x=>run(9,j=>run(4,i=>(i*3+j+x)%5?r(x-9+i*4.9,-91+j*7.2,2.8,2.6,(i+j)%3?warm:cream,.95):'')))+s('M-78 -105Q-60 -98.5 -48 -98.5H60Q76 -99 86 -106',ice,1.6)}),
 supertrees:()=>{const t=(x,k)=>{const b=run(11,i=>{const a=-24+i*4.8;return `M0 -58Q${n(a*.35)} -72 ${n(a)} ${n(-86+Math.abs(a)*.1)}`});return at(x,0,k,p('M-5 0Q-2.4 -36 -3 -60H3Q2.4 -36 5 0z',BASE)+s(b,'#3a4f66',1.3)+s('M-24 -84Q0 -92 24 -84','#3a4f66',1.6)+on(p('M-5 0Q-2.4 -36 -3 -60H3Q2.4 -36 5 0z','#8f5bd6',.75)+s(b,'#d79bff',1.1,.9)+s('M-24 -84Q0 -92 24 -84','#ffb3e6',1.6)))};return t(-26,1.05)+t(24,.86)+t(2,1.5)},
 steptower:()=>mark(q(-24,-70,48,70)+q(-18,-112,36,112)+q(-12,-132,24,20)+'M-12 -132L0 -156L12 -132z'+q(-.8,-168,1.6,14),
  {glow:run(15,j=>run(6,i=>(i*5+j*2)%5?r(-15+i*5.4,-127+j*8,2.8,4,(i+j)%3?ice:cream,.9):''))+r(-12,-133,24,2.4,cream)}),
 cyber:()=>mark(q(-20,-104,40,104)+'M-20 -104A20 7 0 0 1 20 -104z'+q(20,-64,26,64),
  {shade:run(12,i=>s(`M-20 ${-8-i*8}Q0 ${-4-i*8} 20 ${-8-i*8}`,DARK,1.2,.6)),glow:run(12,i=>s(`M-18 ${-12-i*8}Q0 ${-8-i*8} 18 ${-12-i*8}`,i%3?ice:cream,2.2,.7))+run(6,j=>run(3,i=>r(24+i*7,-58+j*9,3.8,4.6,(i+j)%2?warm:cream,.9)))})
};

// style: the kind of houses. tall: how high the skyline stands. left/right: [landmark, x, base, scale]
const CITIES={
 mumbai:{name:'Mumbai',style:'flat',tall:1.15,left:['gateway',69,733,1.06],right:['sealink',338,716,.98],palms:1},
 delhi:{name:'Delhi',style:'flat',tall:.8,left:['indiagate',68,733,1.18],right:['qutub',343,730,1.02]},
 bengaluru:{name:'Bengaluru',style:'flat',tall:1,left:['vidhana',70,733,.86],right:['steptower',340,733,1.02],palms:1},
 kolkata:{name:'Kolkata',style:'arched',tall:.75,left:['howrah',190,718,1.04],right:null},
 hyderabad:{name:'Hyderabad',style:'flat',tall:.95,left:['charminar',66,733,1.16],right:['cyber',330,733,1.02]},
 jaipur:{name:'Jaipur',style:'haveli',tall:.62,left:['hawamahal',67,733,1.0],right:['chhatri',338,718,1.06]},
 dubai:{name:'Dubai',style:'glass',tall:1.3,left:['burjkhalifa',74,733,.98],right:['burjalarab',328,733,1.0],palms:1},
 singapore:{name:'Singapore',style:'glass',tall:1.15,left:['marina',82,733,1.12],right:['supertrees',338,733,.98],palms:1},
 london:{name:'London',style:'pitched',tall:.7,left:['bigben',42,733,.98],right:['londoneye',334,728,.98]},
 newyork:{name:'New York',style:'brick',tall:1.4,left:['empire',68,733,.98],right:['chrysler',338,733,.98]}
};
const TINT={flat:['#1d3045','#16273a','#0e1d2d'],arched:['#2a3342','#1f2a3a','#101d2c'],haveli:['#49323f','#392835','#221c2a'],glass:['#203a54','#182e46','#0e2033'],pitched:['#2c3242','#212939','#111b29'],brick:['#33303c','#262735','#131c2a']};
function defs(){const g=(id,a,b)=>`<radialGradient id="${id}"><stop offset="0" stop-color="${a}" stop-opacity=".8"/><stop offset=".2" stop-color="${a}" stop-opacity=".4"/><stop offset=".5" stop-color="${a}" stop-opacity=".13"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient>`;
 const f=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${a}" stop-opacity=".95"/><stop offset=".55" stop-color="${b}" stop-opacity=".78"/><stop offset="1" stop-color="${b}" stop-opacity=".55"/></linearGradient>`;
 return g('gw','#ff9e23')+g('gc','#83d5ff')+f('flood','#ffb95e','#c98549')+f('rose','#ff9d76','#d56f66')}
const lamp=(x,y,w,h,cool,shape)=>`<g class="lamp">${shape?`<path d="${shape(x+w/2,y+h,w,h)}" fill="${cool?'#a5dcf0':'#ffc864'}"/>`:r(x,y,w,h,cool?'#a5dcf0':'#ffc864')}${r(x,y,w,h*.2,'#fff3c5',.4)}<path d="M${n(x+w/2)} ${n(y)}v${n(h)}M${n(x)} ${n(y+h*.45)}h${n(w)}" stroke="#0b1828" stroke-width=".7" opacity=".5" fill="none"/>${c(x+w/2,y+h/2,h*1.35,cool?'url(#gc)':'url(#gw)',.6)}</g>`;
function house(x,y,w,style,shade,z){
 const h=WALL-y,col=TINT[style][shade];let o='',roof='';
 if(style==='pitched'){const k=Math.max(1,Math.round(w/26));for(let i=0;i<k;i++){const a=x+i*w/k,b=w/k;roof+=p(`M${n(a-1)} ${n(y)}L${n(a+b/2)} ${n(y-11)}L${n(a+b+1)} ${n(y)}z`,col)+r(a+b*.68,y-15,4.4,12,col)+r(a+b*.68,y-17,1.5,3,col)+r(a+b*.68+2.8,y-17,1.5,3,col)}}
 else if(style==='haveli'){roof=r(x-2,y-3,w+4,3.5,col)+run(Math.floor(w/7),i=>p(arch(x+4+i*7,y-2,5,6),col))+(z()>.4?p(dome(x+w*.5,y-7,6,11)+q(x+w*.5-7,y-8,14,5),col):'')}
 else if(style==='glass'){roof=z()>.5?p(`M${n(x)} ${n(y+1)}L${n(x+w)} ${n(y-9)}V${n(y+1)}z`,col):r(x+w*.25,y-6,w*.5,7,col);if(z()>.6)roof+=r(x+w*.5-.6,y-24,1.2,20,col)}
 else if(style==='brick'){roof=r(x-1.5,y-2.5,w+3,3.5,col);if(z()>.45){const a=x+w*.3;roof+=p(`M${n(a-6)} ${n(y-9)}h12v-11h-12zM${n(a-7)} ${n(y-20)}L${n(a)} ${n(y-27)}L${n(a+7)} ${n(y-20)}z`,col)+s(`M${n(a-5)} ${n(y-2)}v-7M${n(a+5)} ${n(y-2)}v-7`,col,1.3)}}
 else{roof=r(x-2,y-3,w+4,4,col);const k=z();if(k>.5){const a=x+w*.28;roof+=r(a-6,y-17,12,10,col)+r(a-7,y-18.5,14,2,col)+s(`M${n(a-4)} ${n(y-2)}v-6M${n(a+4)} ${n(y-2)}v-6`,col,1.3)}else if(k>.25)roof+=s(`M${n(x+w*.6)} ${n(y-2)}v-18m-6 2h12m-10 4h8`,col,1.1)}
 o+=roof+r(x,y,w,h,col)+r(x,y,1.6,h,'#ffffff',.035);
 const glass=style==='glass',ww=glass?9.5:style==='haveli'?6.4:7.6,wh=glass?6.4:11,gx=glass?11.6:style==='haveli'?11.5:13.2,gy=glass?10.6:18.4,cols=Math.max(1,Math.floor((w-5)/gx)),ox=x+(w-cols*gx+gx-ww)/2,shape=style==='arched'?round:style==='haveli'?arch:null;
 for(let yy=y+7;yy<WALL-wh-1;yy+=gy)for(let i=0;i<cols;i++){const xx=ox+i*gx;o+=shape?p(shape(xx+ww/2,yy+wh,ww,wh),DARK,.75):r(xx,yy,ww,wh,DARK,.75);if(z()<(glass?.6:.64))o+=lamp(xx,yy,ww,wh,z()<(glass?.5:.2),shape);if(style==='flat'&&shade&&z()>.72)o+=r(xx-1.5,yy+wh+1,ww+3,1.2,'#24394f')}
 return o
}
// Distant towers in two layers, as in the home town
function distance(style,tall,z,dip){
 let o='';for(const [col,y0,span] of [['#4a4247',632,44],['#303342',654,30]])for(let x=-6;x<394;){const w=11+z()*20,mid=x+w/2,low=dip&&mid<150,y=y0-(z()*span)*(low?.35:1)*tall+(low?8:0);
  o+=r(x,y,w+.6,WALL-y,col);if(style==='glass'||style==='brick'){if(z()>.7)o+=r(x+w/2-.6,y-13,1.2,14,col)}else if(style==='pitched'){if(z()>.6)o+=p(`M${n(x)} ${n(y+.5)}L${n(x+w/2)} ${n(y-12)}L${n(x+w)} ${n(y+.5)}z`,col)}else if(style==='haveli'||style==='arched'){if(z()>.6)o+=p(dome(x+w/2,y+.5,w*.32,w*.6),col)}else if(z()>.55)o+=r(x+w*.3,y-5,6,5.5,col);
  for(let yy=y+5;yy<706;yy+=6.4)for(let xx=x+3;xx<x+w-3;xx+=5)if(z()<.3)o+=on(r(xx,yy,1.7,2.3,z()<.2?'#a5dcf0':'#ffbf66',.8));x+=w}
 return o
}
const palm=(x,k,flip)=>{const leaf=[[-34,-10],[-28,-24],[-12,-34],[8,-34],[25,-25],[33,-10],[-22,8],[22,9]];return `<g transform="translate(${x} 735) scale(${flip?-k:k} ${k})">`+s('M0 0Q-5 -45 4 -92','#050d18',5)+leaf.map(([a,b])=>p(`M4 -92Q${n(4+a*.5)} ${n(-92+b-12)} ${4+a} ${-92+b+8}Q${n(4+a*.45)} ${n(-92+b+2)} 4 -90z`,'#050d18')).join('')+'</g>'};
function split(){ // reuse the home town's wall, string lights, people slot and plants
 const t=ART.town,wall=t.indexOf('<rect x="0" y="733"'),pair=t.search(/<g [^>]*class="pair"/),end=t.indexOf('</g>',pair)+4;
 const plant=t.slice(t.indexOf('<g transform="translate(378 735)'),t.indexOf('<g transform="translate(335 735)'));
 return {defs:t.slice(t.indexOf('<defs>')+6,t.indexOf('</defs>')),pair:t.slice(pair,end),plant,wall:t.slice(wall,-6)}
}
let parts;const cache={};
function tile(key,side){
 const id=key+(side?'-side':'');if(cache[id])return cache[id];
 parts=parts||split();const C=CITIES[key],z=rng(id+'2027'),st=C.style;for(let i=0;i<9;i++)z();
 let o=distance(st,C.tall,z,!side);
 const put=m=>m?at(m[1],m[2],m[3],L[m[0]]()):'';
 if(!side&&C.left&&C.left[0]==='howrah')o+=put(C.left);
 // back row, then the landmarks, then a low front row
 const row=(a,b,top,vary,shade,wmin,wmax)=>{let x=a;while(x<b-8){let w=wmin+z()*(wmax-wmin);if(b-x-w<wmin*.6)w=b-x;o+=house(x,top-z()*vary,w,st,shade,z);x+=w+(z()<.3?2:0)}};
 if(side){row(-4,394,664,46*C.tall,0,34,58);row(-8,398,700,20,2,44,70)}
 else if(C.left[0]==='howrah'){row(-6,96,704,8,1,34,50);row(96,300,690,12,1,36,54);row(300,396,700,10,1,34,48)}
 else{row(124,298,672,22*C.tall,0,34,52);o+=put(C.right);o+=put(C.left);row(278,396,709,9,2,38,56);if(st!=='glass')row(122,282,702,8,2,40,60)}
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="390" height="324" viewBox="0 520 390 324"><defs>'+parts.defs+defs()+'</defs>'+o+(side?'':parts.pair+(C.palms?palm(384,.95,1):parts.plant))+parts.wall+'</svg>';
 return cache[id]=svg
}
return {list:CITIES,tile}
})();
