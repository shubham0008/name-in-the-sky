// Silly extras for the terrace and the sky. Same grid as the town: 390 wide, wall top at 733.
const PROPS=(()=>{
const INK='#050d18',RIM='#c08f58';
const EDGE='#fff6e2';
const edge=s=>s.replace(/<g class="p-(?:note|steam)[^]*?<\/g>/g,'').replace(/<path class="p-beam"[^>]*>/g,'').replace(/fill="none" stroke="[^"]*" stroke-width="([\d.]+)"/g,(_,n)=>`fill="none" stroke="${EDGE}" stroke-width="${+n+3.4}"`).replace(/fill="#[^"]*"/g,`fill="${EDGE}" stroke="${EDGE}" stroke-width="3.4" stroke-linejoin="round"`);
const HEADS={friends:[[163,626,1],[212,619,1]],family:[[172,612,1],[223,651,.72]],couple:[[186,627,.95],[210,620,.95]]};
const g=(x,y,k,cls,inner)=>`<g transform="translate(${x} ${y}) scale(${k})"><g class="${cls}">${edge(inner)}${inner}</g></g>`;
const line=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const fill=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const list={
 cat:{name:'Terrace cat',box:'270 668 82 72',draw:()=>g(304,733,1.62,'p-cat',
   `<g class="p-tail">${line('M10 -4C24 -2 27 -14 21 -22C18 -27 22 -31 26 -29','#f2a04e',5)}${line('M23 -20.500l-4.500 1.500M24.500 -12l-4.500 -.5','#c96f2a',2)}</g>`+
   fill('M-12 0C-14 -14 -8 -21 -5 -24L-7 -38L-1.500 -33H4L9 -38L8 -25C13 -19 15 -9 13 0z','#f2a04e')+fill('M-5 0C-7 -9 -3 -15 1.500 -15S9 -9 7 0z','#fff1dc')+line('M-10.500 -10l4 1M-9.500 -14.500l3.500 1.500M12.500 -10l-3.500 1M-1 -32l.6 3.500M3.500 -32l-.6 3.500','#c96f2a',1.700)+fill('M-5.200 -34.500L-2.600 -31.500L-4.800 -29.500zM7.200 -34.500L4.800 -31.500L6.800 -29.500z','#ffc9b0')+
   `<g class="p-blink"><ellipse cx="-2" cy="-26.500" rx="2" ry="2.500" fill="#1d1510"/><ellipse cx="5" cy="-26.500" rx="2" ry="2.500" fill="#1d1510"/><circle cx="-1.300" cy="-27.400" r=".7" fill="#fff"/><circle cx="5.700" cy="-27.400" r=".7" fill="#fff"/></g>`+fill('M.4 -23.500h2.400l-1.200 1.500z','#d9604c')+line('M1.600 -22c-.3 1.500 -2 1.600 -2.600 .8M1.600 -22c.3 1.500 2 1.600 2.600 .8M-6 -23.500l-6 -1M-6 -22l-6 1.300M9 -23.500l6 -1M9 -22l6 1.300','#6b3b1a',.7))},
 dog:{name:'Singing dog',box:'46 642 82 98',draw:()=>g(80,733,1.42,'p-dog',
   fill('M-15 0C-17 -14 -13 -24 -5 -28L10 -26C14 -16 14 -8 13 0z','#c98a55')+fill('M4 0C3 -9 5 -16 9 -20L13 -10V0z','#ffeed6')+`<g class="p-tail">${line('M-14 -4C-23 -6 -25 -13 -22 -18','#c98a55',4.500)}</g>`+
   `<g class="p-howl">${fill('M-7 -26C-10 -37 -3 -45 6 -46L19 -56L22 -52L15 -43C14 -33 9 -26 2 -24z','#c98a55')}${fill('M-2 -43C-9 -42 -11 -34 -9 -28C-4 -29 -1 -35 1 -40z','#7d4d2c')}<circle cx="20.500" cy="-54" r="2.200" fill="#1d1510"/>${line('M5.500 -42.500l3 1.800','#1d1510',1.500)}${line('M14 -45L18.500 -48','#7a2b22',1.300)}</g>`+line('M-6 -25.500Q1 -21.500 9 -25','#e8505b',3.200)+
   `<g class="p-note" fill="#ffd27a"><path d="M27 -62v-9l6 -1.500v8.500a2.200 1.800 0 1 1 -1.300 -1.600v-4.600l-3.400 .9v6.200a2.200 1.800 0 1 1 -1.300 -1.600z"/></g>`)},
 hats:{name:'Party hats',box:'146 586 86 62',draw:d=>{const who=choices(d).pair;return (HEADS[who]||PEOPLE.heads(who)).map(([x,y,k],i)=>g(x,y,k,'p-hat'+(i%2?' p-late':''),
   fill('M-12 3L1 -28L13 3Q0 8 -12 3z',['#e8505b','#ffc14d','#5fb0f0','#7ed08c'][i%4])+line('M-8.500 -4.500Q1 -1 10 -4.500M-5 -13Q1 -10.500 6.800 -13',i%2?'#e8505b':'#ffe9b0',2.200)+`<circle cx="1" cy="-29" r="4" fill="${i%2?'#9ed5ff':'#ffe9b0'}"/>`)).join('')}},
 chai:{name:'Cutting chai',box:'331 666 56 74',draw:()=>g(359,733,1.66,'',[-7.500,7.500].map((x,i)=>`<g transform="translate(${x} 0)">${fill('M-6 -17H6L4.600 0H-4.600z','#eaf4f8')}${fill('M-5 -13H5L3.900 -1.400H-3.900z','#cf7f3a')}${fill('M-5 -13H5L4.800 -10.800H-4.800z','#f0b878')}${line('M-3 -14.500L-2.200 -3','#ffffff',1)}<g class="p-steam${i?' p-late':''}">${line('M-2 -21C-5 -25 1 -27 -2 -32M2.500 -20.500C0 -24 5 -26 2.500 -30','#fff6e2',1.500)}</g></g>`).join(''))},
 uncle:{name:'Dancing uncle',box:'8 626 78 114',draw:()=>g(47,733,1.34,'p-dance',
   line('M-5 -26L-9 -13L-6 -1M5 -26L11 -14L8 -1','#e9dcc0',6.500)+line('M-7 0h-5M9 0h5',INK,3.200)+`<g class="p-arm">${line('M-9 -48L-19 -57L-15 -70','#e8505b',5.500)}<circle cx="-14.500" cy="-73" r="3" fill="#b9794e"/></g><g class="p-arm p-late">${line('M9 -48L20 -55L19 -69','#e8505b',5.500)}<circle cx="19" cy="-72" r="3" fill="#b9794e"/></g>`+
   fill('M-10 -51Q0 -56 10 -51C14 -42 14 -30 10 -24Q0 -20 -10 -24C-14 -30 -13 -42 -10 -51z','#e8505b')+line('M0 -52V-30','#ffd27a',1.200)+
   `<circle cx="0" cy="-63" r="9" fill="#b9794e"/>`+fill('M-9 -64C-10 -73 9 -74 9 -64C6 -68 -5 -69 -9 -64z','#2c2320')+line('M-6 -63h4.500M1.500 -63h4.500M-1.500 -63h3',INK,1.500)+fill('M-5 -58.500Q0 -61.500 5 -58.500Q0 -57 -5 -58.500z','#2c2320'))},
 ufo:{name:'Cow and UFO',box:'290 492 88 104',draw:()=>g(334,520,1,'p-ufo',
   `<path class="p-beam" d="M-11 8L-27 72H27L11 8z" fill="#a9ffcf" opacity=".26"/>`+`<g class="p-cow"><g transform="translate(0 47) rotate(-14)">${fill('M-13 -6Q-14 -10 -9 -10H7Q11 -10 11 -5V3H7V10H4V4H-6V10H-9V4Q-13 3 -13 -6z','#f4efe6')}${fill('M-8 -10h6q0 6 -4 6t-2 -6zM3 -5q5 -1 4 4q-5 1 -4 -4z',INK)}${fill('M10 -12L19 -11L18 -3L12 -2z','#f4efe6')}${fill('M16 -6h4v4h-4z','#e8a3a0')}<circle cx="14.500" cy="-8.500" r="1" fill="${INK}"/>${line('M11 -12l-2 -3M17 -12l2 -3M-13 -6q-5 2 -4 8','#f4efe6',1.300)}</g></g>`+
   fill('M-13 0C-13 -17 13 -17 13 0z','#bfe9ff')+`<circle cx="0" cy="-5" r="4.500" fill="#7ee28c"/><circle cx="-1.700" cy="-5.500" r="1.100" fill="${INK}"/><circle cx="1.700" cy="-5.500" r="1.100" fill="${INK}"/><ellipse cx="0" cy="2" rx="29" ry="7.500" fill="#8794a8"/><ellipse cx="0" cy="0" rx="29" ry="6" fill="#aebacb"/>`+[-19,-7,7,19].map((x,i)=>`<circle class="p-lamp${i%2?' p-late':''}" cx="${x}" cy="1.500" r="2" fill="#ffd166"/>`).join(''))},
 auto:{name:'Rocket auto',box:'52 532 84 56',draw:()=>g(100,570,1,'p-auto',
   `<g class="p-flame">${fill('M-25 -7L-47 -2L-25 4z','#ff9b46')}${fill('M-25 -5L-38 -2L-25 2z','#fff0b8')}</g>`+fill('M-26 -10H-18V6H-26z','#e8505b')+fill('M-20 -16Q-19 -25 -9 -25H9Q15 -24 19 -9L21 -7H-20z','#ffc83d')+fill('M-20 -8H22Q25 -1 23 6H-20z','#2f9e5b')+fill('M-13 -20H-2V-9H-13zM2 -20H9Q12 -18 15 -9H2z','#16314d')+`<circle cx="7" cy="-13" r="3" fill="#b9794e"/>`+line('M-20 -1.500H23','#ffe9b0',1.300)+`<circle cx="-11" cy="7" r="5" fill="${INK}"/><circle cx="16" cy="7" r="5" fill="${INK}"/><circle cx="-11" cy="7" r="1.800" fill="#aebacb"/><circle cx="16" cy="7" r="1.800" fill="#aebacb"/><circle cx="23.500" cy="-3.500" r="1.800" fill="#fff6e2"/>`)},
 moon:{name:'Cool moon',box:'-30 -30 60 60',sky:1,draw:()=>`<g class="p-moon"><circle r="25" fill="#ffe9b0"/><circle r="25" fill="#ffc86a" opacity=".25"/><circle cx="-13" cy="-13" r="3.500" fill="#f0cf8c"/><circle cx="12" cy="15" r="2.600" fill="#f0cf8c"/><circle cx="-15" cy="9" r="2" fill="#f0cf8c"/>${fill('M-19 -6H19V-3Q18 6 10 6Q3 6 1.500 -2H-1.500Q-3 6 -10 6Q-18 6 -19 -3z',INK)}${line('M-15 -3l4 4M5 -3l4 4','#7fc4ff',1.300)}${line('M-9 12Q0 19 10 11','#a8672c',2.200)}</g>`}
};
const MAX=3;
const clean=v=>Array.isArray(v)?Object.keys(list).filter(k=>v.includes(k)).slice(0,MAX):[];
const layer=d=>clean(d.extras).filter(k=>!list[k].sky).map(k=>list[k].draw(d)).join('');
const wrapSvg=(inner,cls='')=>`<svg xmlns="http://www.w3.org/2000/svg" width="390" height="404" viewBox="0 440 390 404"${cls}>${inner}</svg>`;
return {list,MAX,clean,layer,
 town:d=>wrapSvg(layer(d)),
 moon:d=>clean(d.extras).includes('moon')?`<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="-30 -30 60 60">${list.moon.draw()}</svg>`:'',
 thumb:k=>{const p=list[k];return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${p.box}">${p.draw({pair:'friends'})}</svg>`}}
})();
