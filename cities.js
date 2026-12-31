// Cities around the world, drawn by code in the same flat style as the home town.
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
  {shade:run(12,i=>s(`M-20 ${-8-i*8}Q0 ${-4-i*8} 20 ${-8-i*8}`,DARK,1.2,.6)),glow:run(12,i=>s(`M-18 ${-12-i*8}Q0 ${-8-i*8} 18 ${-12-i*8}`,i%3?ice:cream,2.2,.7))+run(6,j=>run(3,i=>r(24+i*7,-58+j*9,3.8,4.6,(i+j)%2?warm:cream,.9)))}),
 eiffel:()=>mark('M-38 0Q-14 -50 -5 -120L-1.6 -186H1.6L5 -120Q14 -50 38 0H25Q19 -23 0 -24Q-19 -23 -25 0z'+q(-24,-50,48,5)+q(-12.5,-97,25,4)+q(-.7,-200,1.4,15),
  {shade:p('M-15 -29Q0 -36 15 -29L11.5 -45H-11.5z',DARK)+p('M-8.6 -54L-4 -92H4L8.6 -54z',DARK)+p('M-2.8 -101L-1 -150H1L2.8 -101z',DARK,.8),glow:s('M-31 -4L-17 -44M31 -4L17 -44M-27 -22L-19 -28M27 -22L19 -28M-14 -58L-7 -92M14 -58L7 -92M-12 -70H12M-9 -84H9M-4 -112H4M-3.4 -130H3.4M-2.6 -150H2.6',cream,1,.75)+run(9,i=>c(-20+i*5,-47.5,1.1,cream))+c(0,-200,2,'#fff')}),
 arcdetriomphe:()=>mark(q(-34,-66,68,66)+q(-37,-72,74,7)+q(-33,-86,66,14)+q(-35,-88,70,3)+q(-38,-4,76,4),
  {shade:p(round(0,0,25,52),DARK)+s('M-34 -56H34',DARK,1,.5)+r(-30,-46,11,26,DARK,.35)+r(19,-46,11,26,DARK,.35),glow:p(round(0,0,25,52),'#ff9d3c',.4)+run(9,i=>c(-28+i*7,-79,1.6,cream,.9))}),
 brandenburg:()=>mark(q(-56,-5,112,5)+each([-49,-31,-12,12,31,49],x=>q(x-3.8,-50,7.6,50))+q(-55,-60,110,11)+q(-46,-71,92,11)+q(-17,-78,34,8)+'M-14 -78V-85L-11 -91L-9 -85H-5L-3 -91L-1 -85H3L6 -96L9 -85H13V-78z',
  {shade:s('M-55 -55H55',DARK,1,.55)+run(9,i=>r(-41+i*9.5,-69,5,6.5,DARK,.3)),glow:each([-40,-21.5,0,21.5,40],x=>r(x-(x?5.2:8),-49,x?10.4:16,44,'#ff9d3c',.42))+run(12,i=>c(-50+i*9.1,-61,1.1,cream))}),
 fernsehturm:()=>mark('M-5.5 0L-2 -136H2L5.5 0z'+'M-12 -147a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z'+'M-3 -158H3L1.6 -176H-1.6z'+q(-.8,-208,1.6,34),
  {shade:s('M-12 -147H12',DARK,1.2,.6),glow:run(8,i=>c(-9.8+i*2.8,-144,1.1,cream))+run(6,i=>c(-7+i*2.8,-151,1,ice))+c(0,-208,1.9,'#ff7a66')+c(0,-180,1.3,'#ff7a66')}),
 colosseum:()=>{const row=(y,h,to)=>run(11,i=>{const x=-55+i*11;return x<to?p(round(x,y,6.6,h),DARK):''}),lit=(y,h,to)=>run(11,i=>{const x=-55+i*11;return x<to?p(round(x,y,6.6,h),i%3?warm:'#ff9d3c',.8):''});
  return mark('M-62 0V-64Q-36 -73 2 -72L7 -59L22 -57L30 -43L62 -39V0z'+q(-65,-3,130,3),{shade:row(-3,14,60)+row(-23,14,60)+row(-43,13,24)+s('M-62 -20.500H62M-62 -40.500H28M-62 -59H4',DARK,1.2,.55),glow:lit(-3,14,60)+lit(-23,14,60)+lit(-43,13,24)})},
 stpeters:()=>mark(q(-48,-34,96,34)+q(-51,-38,102,5)+'M-18 -38L0 -48L18 -38z'+q(-20,-58,40,20)+'M-21 -57C-21 -80 -10 -90 0 -91C10 -90 21 -80 21 -57z'+q(-3.4,-101,6.8,11)+q(-.6,-113,1.2,12)+q(-3,-110,6,1.2)+each([-36,36],x=>q(x-6,-46,12,9)+`M${x-6} -46Q${x} -56 ${x+6} -46z`),
  {shade:s('M-13 -58Q-12 -80 -3 -90M0 -58V-90M13 -58Q12 -80 3 -90',DARK,1,.5),glow:run(9,i=>r(-42+i*10,-29,4,24,'#ff9d3c',.55))+run(6,i=>r(-16.5+i*6,-55,3,12,cream,.8))+c(0,-96,1.8,cream)}),
 sagrada:()=>{const sp=(x,w,h)=>`M${x-w} 0L${n(x-w*.8)} ${n(-h*.55)}Q${n(x-w*.55)} ${n(-h*.88)} ${x} ${-h}Q${n(x+w*.55)} ${n(-h*.88)} ${n(x+w*.8)} ${n(-h*.55)}L${x+w} 0z`;const all=[[-40,6.5,112],[-23,7,134],[23,7,134],[40,6.5,112],[0,8.5,166]];
  return mark(all.map(a=>sp(...a)).join('')+q(-46,-40,92,40)+each([-28,0,28],x=>`M${x-13} -40L${x} -60L${x+13} -40z`),{shade:p(arch(0,0,17,36)+arch(-28,0,14,29)+arch(28,0,14,29),DARK),glow:p(arch(0,0,17,36)+arch(-28,0,14,29)+arch(28,0,14,29),warm,.65)+all.map(([x,w,h])=>run(6,i=>r(x-1.1,-h*.42-i*h*.075,2.2,h*.04,i%2?cream:warm,.95))+c(x,-h,2,cream)).join('')})},
 glories:()=>mark('M-18 0V-74C-18 -112 -9 -130 0 -132C9 -130 18 -112 18 -74V0z',
  {glow:run(17,j=>run(7,i=>{const y=-7-j*7.3,h=-y,w=h<74?18:18*Math.sqrt(Math.max(0,1-Math.pow((h-74)/58,2))),x=-15+i*5;return Math.abs(x)<w-1.5&&(i*3+j*2)%7?r(x-1.7,y,3.4,4.4,j<5?'#ff8a70':j<10?'#c994ff':'#7fc4ff',.9):''}))}),
 bluemosque:()=>{const m=(x,h)=>q(x-2.2,-h,4.4,h)+q(x-3.8,-h*.62,7.6,2.4)+q(x-3.8,-h*.84,7.6,2.4)+`M${x-2.8} ${-h}L${x} ${-h-15}L${x+2.8} ${-h}z`,cap=(x,y,a,h)=>`M${x-a} ${y}Q${x-a} ${y-h} ${x} ${y-h}Q${x+a} ${y-h} ${x+a} ${y}z`;
  return mark(m(-58,118)+m(58,118)+m(-43,134)+m(43,134)+q(-40,-34,80,34)+cap(0,-50,25,27)+q(-25,-51,50,18)+cap(-28,-33,13,14)+cap(28,-33,13,14)+q(-.6,-88,1.2,11),{shade:p(arch(0,0,14,26),DARK),glow:p(arch(0,0,14,26),warm,.8)+run(8,i=>p(arch(-20+i*5.7,-41,3,7),cream,.95))+each([-28,-16,16,28],x=>p(arch(x,-6,5,14),warm,.85))+each([[-58,118],[58,118],[-43,134],[43,134]],([x,h])=>c(x,-h*.62,1.5,cream)+c(x,-h*.84,1.5,cream))})},
 galata:()=>mark(q(-16,-78,32,78)+q(-19,-92,38,14)+q(-21,-80,42,3)+'M-18 -92L0 -128L18 -92z'+q(-.6,-138,1.2,11),
  {shade:s('M-16 -26H16M-16 -52H16',DARK,1,.55),glow:run(6,i=>p(arch(-14+i*5.6,-81,3.4,8.5),cream,.95))+each([-60,-34,-9],y=>each([-7,7],x=>p(arch(x,y,4,9),warm,.9)))}),
 pyramids:()=>mark('M10 0L52 -58L94 0z'+'M-68 0L-10 -92L48 0z',{shade:p('M-10 -92L10 0H48z',DARK,.4)+p('M52 -58L64 0H94z',DARK,.4)+s('M-55 -20H9M-43 -39H4M-31 -58H-2M-20 -76H-6',DARK,.8,.4),glow:run(9,i=>c(-60+i*17,-1.5,1.4,warm)),flood:'flood'}),
 cairotower:()=>mark('M-6.500 0L-5 -126H5L6.500 0z'+'M-5 -126L-12 -141H12L5 -126z'+q(-8,-150,16,9)+q(-4,-158,8,8)+q(-.8,-182,1.6,24),
  {shade:s(run(10,i=>`M-5.5 ${-4-i*12}L5.5 ${-16-i*12}M5.5 ${-4-i*12}L-5.5 ${-16-i*12}`),DARK,.9,.6),glow:run(6,i=>c(-8.5+i*3.4,-138,1.2,cream))+run(5,i=>r(-6.5+i*2.8,-148,1.7,5,'#7fc4ff',.95))+s('M-5.6 -30H5.6M-5.2 -62H5.2M-5 -94H5','#c994ff',2,.9)+c(0,-182,1.7,'#ff7a66')}),
 tokyotower:()=>mark('M-32 0Q-11 -58 -4.4 -112L-1.6 -172H1.6L4.4 -112Q11 -58 32 0H22Q16 -27 0 -29Q-16 -27 -22 0z'+q(-13,-80,26,11)+q(-5.5,-120,11,6)+q(-.7,-190,1.4,19),
  {shade:p('M-12 -35Q0 -40 12 -35L8.6 -62H-8.6z',DARK)+p('M-5 -84L-2.6 -110H2.600L5 -84z',DARK,.8),glow:s('M-26 -6L-15 -36M26 -6L15 -36M-18 -30H18M-13 -48H13M-10 -58H10M-5 -92H5M-4 -102H4M-3 -130H3M-2.500 -148H2.500','#ffe2c0',1.2,.85)+run(8,i=>r(-11.5+i*3,-78,1.9,6,cream,.95))+c(0,-190,1.8,'#ff7a66'),base:'#6d3b3b',flood:'rose'}),
 pagoda:()=>{const t=[[34,0],[30,-24],[26,-46],[22,-66],[18,-84]];return mark(t.map(([w,y],i)=>q(-w*.55,y-18,w*1.1,18)+`M${-w} ${y-15}Q${-w*.62} ${y-18} ${-w*.42} ${y-25}H${w*.42}Q${w*.62} ${y-18} ${w} ${y-15}z`).join('')+q(-1,-132,2,24)+run(5,i=>q(-3.2,-114-i*3.6,6.4,1.5)),
  {shade:t.map(([w,y])=>s(`M${-w*.5} ${y-13}H${w*.5}`,DARK,1,.5)).join(''),glow:t.map(([w,y])=>run(4,i=>r(-w*.44+i*w*.24,y-12,w*.15,9,i%2?warm:cream,.9))+each([-w+1,w-1],x=>c(x,y-13,1.4,'#ff9d3c'))).join(''),base:'#5b3c4a',flood:'rose'})},
 operahouse:()=>mark(q(-68,-13,136,13)+'M-60 -13C-58 -34 -46 -52 -28 -59C-31 -42 -30 -26 -24 -13z'+'M-37 -13C-34 -44 -18 -68 6 -77C1 -54 2 -32 10 -13z'+'M2 -13C6 -38 20 -56 40 -63C35 -45 36 -28 42 -13z'+'M36 -13C40 -29 50 -39 63 -43C59 -32 60 -22 64 -13z',
  {shade:s('M-50 -13Q-46 -38 -28 -59M-22 -13Q-16 -48 6 -77M14 -13Q20 -42 40 -63M45 -13Q50 -31 63 -43',DARK,1,.5)+s('M-68 -8H68',DARK,1,.5),glow:p('M-60 -13C-58 -34 -46 -52 -28 -59C-31 -42 -30 -26 -24 -13zM-37 -13C-34 -44 -18 -68 6 -77C1 -54 2 -32 10 -13zM2 -13C6 -38 20 -56 40 -63C35 -45 36 -28 42 -13zM36 -13C40 -29 50 -39 63 -43C59 -32 60 -22 64 -13z','#fff3dc',.5)+run(16,i=>c(-63+i*8.4,-5,1.3,i%3?warm:ice))}),
 harbour:()=>{const D=-26,a=x=>-88+88*.72*Math.pow(x/78,2),b=x=>-74+74*.92*Math.pow(x/78,2),xs=Array.from({length:14},(_,i)=>-78+i*12),line=f=>'M'+xs.map(x=>n(x)+' '+n(f(x))).join('L'),web=xs.map((x,i)=>`M${x} ${n(a(x))}V${n(Math.max(b(x),D))}`+(i<13?`L${x+12} ${n(a(x+12))}`:'')).join('')+xs.filter(x=>b(x)<D).map(x=>`M${x} ${n(b(x))}V${D}`).join('');
  return s(web,'#3a4f66',1)+s(line(a)+line(b),'#3a4f66',2.4)+on(s(web,'#ffb45a',.9,.75)+s(line(a)+line(b),'#ffc878',2))+mark(q(-140,D,280,5)+each([-84,84],x=>q(x-7,-52,14,52)+q(x-8.5,-54,17,4)))+on(run(22,i=>c(-132+i*12.6,D-1.5,1.3,cream)))},
 cntower:()=>mark('M-8 0L-2.6 -138H2.600L8 0z'+'M-3 -138L-13 -146V-151L-8 -156H8L13 -151V-146L3 -138z'+'M-2.4 -156L-1.8 -178H1.8L2.4 -156z'+q(-3.6,-180,7.2,4)+q(-.8,-214,1.6,34),
  {shade:s('M0 -4V-136',DARK,1.4,.5),glow:run(9,i=>c(-11+i*2.75,-148.5,1.2,cream))+s('M-10.500 -143.500H10.500','#ff7a8a',1.6)+run(8,i=>r(-.9,-18-i*14,1.8,5,'#c994ff',.9))+c(0,-214,1.8,'#ff7a66')}),
 cityhall:()=>mark('M-32 0V-104Q-17 -100 -11 -92V0z'+'M32 0V-86Q17 -82 11 -74V0z'+'M-13 -10Q0 -30 13 -10z',
  {glow:run(12,j=>run(4,i=>(i+j*3)%5&&-8-j*7.6>-92?r(-29.5+i*4.6,-10-j*7.8,3,3.6,(i+j)%3?ice:cream,.9):''))+run(9,j=>run(4,i=>(i*2+j)%5?r(14+i*4.4,-10-j*7.4,3,3.6,(i+j)%3?warm:ice,.9):''))+c(0,-14,2.4,cream)}),
 transamerica:()=>mark('M-23 0L-1 -196H1L23 0z'+'M-15.500 -72L-10 -128H-7V-66zM15.500 -72L10 -128H7V-66z',
  {shade:s('M-7 -4L-1 -150M7 -4L1 -150',DARK,.9,.45),glow:run(17,j=>{const y=-8-j*8.6,w=23*(1+y/196)-3.4;return w>2?run(Math.max(1,Math.floor(w*2/5)),i=>(i*3+j)%4?r(-w+1+i*5,y,2.8,3.6,(i+j)%3?warm:cream,.9):''):''})+c(0,-196,2,'#fff')}),
 goldengate:()=>{const deck=-32,top=-158,cab=`M-150 -62Q-60 -66 -7 ${top}M7 ${top}Q40 -84 96 -60`,hang=run(9,i=>{const x=-20-i*13,t=(-7-x)/143,y=top+(top*-1-62)*(1-Math.pow(1-t,2.6));return `M${x} ${n(Math.min(y,deck-6))}V${deck}`})+run(4,i=>{const x=20+i*13,t=(x-7)/89,y=top+98*(1-Math.pow(1-t,2.2));return `M${x} ${n(Math.min(y,deck-6))}V${deck}`});
  return s(hang,'#6d4640',.8,.9)+s(cab,'#7a463e',2)+on(s(hang,'#ffb09a',.7,.7)+s(cab,'#ff9d86',1.6))+mark(q(-9.500,top,5.600,158)+q(3.900,top,5.600,158)+each([-152,-120,-90,-60],y=>q(-9,y,18,6))+q(-150,deck,260,6),{base:'#6d3b3b',flood:'rose',glow:each([-6.700,6.700],x=>c(x,top-2,1.7,'#ff7a66'))+run(19,i=>c(-140+i*13,deck-2,1.3,cream))})},
 cristo:()=>p('M-66 0C-40 -10 -30 -40 -18 -78Q-9 -98 0 -99Q9 -98 18 -76C32 -36 44 -10 68 0z','#1c2f45')+on(p('M-66 0C-40 -10 -30 -40 -18 -78Q-9 -98 0 -99Q9 -98 18 -76C32 -36 44 -10 68 0z','#2c5a55',.5)+run(12,i=>c(-44+i*8+(i%3)*2,-6-(i*7)%26,1.2,i%3?warm:cream)))+mark(q(-6,-104,12,7)+'M-5 -103L-3.600 -134L-28 -135V-140L-4 -142Q-3 -145 0 -145Q3 -145 4 -142L28 -140V-135L3.600 -134L5 -103z'+'M-3.300 -148a3.300 3.900 0 1 0 6.600 0a3.300 3.900 0 1 0 -6.600 0z',{glow:p('M-5 -103L-3.600 -134L-28 -135V-140L-4 -142Q-3 -145 0 -145Q3 -145 4 -142L28 -140V-135L3.600 -134L5 -103z',cream,.75)+c(0,-148,3.300,cream,.8)+c(0,-126,34,'url(#gw)',.4)}),
 sugarloaf:()=>{const d='M-66 0C-52 -4 -46 -34 -32 -38C-20 -40 -14 -26 -6 -24C2 -60 10 -94 24 -96C42 -96 48 -50 56 0z';return p(d,'#1c2f45')+on(p(d,'#2c5a55',.5)+run(10,i=>c(-54+i*11,-4-(i*5)%14,1.2,i%3?warm:cream)))+s('M-32 -39Q-6 -58 24 -97','#50657c',1)+on(s('M-32 -39Q-6 -58 24 -97',cream,.8,.7)+r(-8,-62,8,5.500,cream,.95)+c(24,-98,2,warm)+c(-32,-40,1.8,warm))},
 angel:()=>mark(q(-30,-7,60,7)+q(-22,-16,44,9)+q(-13,-30,26,14)+'M-4.800 -30L-3.800 -112H3.800L4.800 -30z'+q(-7.500,-119,15,7)+q(-4,-124,8,5)+each([-24,24],x=>q(x-2.500,-22,5,16)),
  {shade:s('M-4.500 -56H4.500M-4.200 -84H4.200',DARK,1,.6),glow:p('M-3.400 -124L-1.400 -142H1.400L3.400 -124zM0 -137C-8 -150 -18 -152 -22 -147C-18 -138 -8 -134 0 -131C8 -134 18 -138 22 -147C18 -152 8 -150 0 -137z','#ffd76a')+c(0,-145.500,2.300,'#ffd76a')+s('M1 -140L8 -154','#ffd76a',1.500)+c(0,-138,24,'url(#gw)',.5)+each([-24,24],x=>c(x,-24,2,cream))+run(7,i=>c(-26+i*8.700,-8.500,1.200,warm))}),
 latino:()=>mark(q(-25,-58,50,58)+q(-17,-128,34,128)+q(-12,-142,24,14)+'M-4 -142L-1.400 -168H1.400L4 -142z'+q(-.800,-192,1.600,25),
  {glow:run(14,j=>run(5,i=>(i*3+j*2)%5?r(-14+i*5.900,-122+j*8.400,3.600,4.200,(i+j)%3?ice:cream,.9):''))+each([-21.500,21.500],x=>run(5,j=>r(x-1.700,-50+j*9.500,3.400,4.500,warm,.9)))+r(-12,-142,24,3,cream,.9)+c(0,-192,1.800,'#ff7a66')}),
 monas:()=>mark(q(-34,-5,68,5)+q(-20,-14,40,9)+'M-30 -27L-22 -14H22L30 -27z'+'M-6 -27L-3.200 -124H3.200L6 -27z'+q(-8,-131,16,7),
  {shade:s('M0 -30V-122',DARK,1.200,.45),glow:p('M0 -156C9 -146 9 -138 5 -131H-5C-9 -138 -7 -146 0 -156z','#ffc93d')+p('M0 -148C4 -142 4 -137 2 -132H-2C-4 -137 -4 -142 0 -148z','#fff3c5')+c(0,-142,24,'url(#gw)',.6)+run(9,i=>c(-24+i*6,-24,1.200,cream))+run(8,i=>c(-28+i*8,-6.500,1.200,warm))}),
 wisma:()=>mark(q(-17,-122,34,122)+'M-17 -122H17V-166Q6 -140 -17 -130z'+q(16,-196,1.600,34),
  {glow:run(14,j=>run(5,i=>(i*5+j*3)%6?r(-14+i*6,-116+j*8.200,3.800,4,(i+j)%3?ice:cream,.9):''))+s('M-16 -130Q6 -140 16.500 -166','#7fc4ff',1.800)+c(16.800,-196,1.800,'#ff7a66')})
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
 newyork:{name:'New York',style:'brick',tall:1.4,left:['empire',68,733,.98],right:['chrysler',338,733,.98]},
 // Later cities. Add new ones only at the end.
 paris:{name:'Paris',style:'pitched',tall:.6,left:['eiffel',66,733,.98],right:['arcdetriomphe',334,716,1.04]},
 berlin:{name:'Berlin',style:'pitched',tall:.7,left:['brandenburg',68,733,1.04],right:['fernsehturm',340,733,.96]},
 rome:{name:'Rome',style:'arched',tall:.55,left:['colosseum',70,733,1.04],right:['stpeters',332,718,1]},
 barcelona:{name:'Barcelona',style:'flat',tall:.7,left:['sagrada',68,733,1.04],right:['glories',338,733,1]},
 istanbul:{name:'Istanbul',style:'arched',tall:.62,left:['bluemosque',70,733,1],right:['galata',338,733,1.05]},
 cairo:{name:'Cairo',style:'arched',tall:.55,left:['pyramids',72,733,1.02],right:['cairotower',338,733,1],palms:1},
 tokyo:{name:'Tokyo',style:'glass',tall:1.1,left:['tokyotower',68,733,1.04],right:['pagoda',338,733,1.06]},
 sydney:{name:'Sydney',style:'glass',tall:1,left:['operahouse',74,733,1.04],right:['harbour',330,725,.92],palms:1},
 toronto:{name:'Toronto',style:'glass',tall:1.2,left:['cntower',68,733,.98],right:['cityhall',326,722,1.1]},
 sanfrancisco:{name:'San Francisco',style:'pitched',tall:.95,left:['transamerica',68,733,.98],right:['goldengate',338,722,.98]},
 rio:{name:'Rio de Janeiro',style:'flat',tall:.7,left:['cristo',68,733,1.12],right:['sugarloaf',318,728,1.1]},
 mexicocity:{name:'Mexico City',style:'flat',tall:.85,left:['angel',68,733,1.12],right:['latino',338,733,1]},
 jakarta:{name:'Jakarta',style:'glass',tall:1.1,left:['monas',68,733,1.12],right:['wisma',338,733,.98],palms:1}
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
