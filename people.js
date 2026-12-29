// More people for the terrace, seen from behind like the first three pairs. Head at x 0, wall at y 0.
const PEOPLE=(()=>{
const INK='#040c15',RIM='#eab673';
const f=(d,c=INK)=>`<path d="${d}" fill="${c}"/>`;
const s=(d,c,w=1.3,o=.7)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const o=(x,y,r,c=INK)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const wide=t=>f('M-22 2C-28 -5 -24 -10 -25 -20L-28 -40Q-30 -55 -21 -61L-10 -66L-9 -75H9L10 -67Q14 -63 21 -62Q30 -59 30 -45L26 -24L28 -11Q33 -5 29 2Z',t)+s('M-11 -64Q-3 -59 9 -65M20 -14L18 -28M-20 -13L-17 -28','#8793a4',1.5,.18);
const slim=t=>f('M-27 2Q-29 -5 -25 -16L-24 -38Q-23 -53 -14 -57L-8 -61L-7 -72H8L7 -61Q11 -57 17 -55Q25 -50 27 -36L29 -14L34 -3Q35 1 30 2Z',t)+s('M-17 -52Q2 -46 14 -55M-24 -13L-20 -29','#8793a4',1.4,.2);
const skull=f('M-9 -69Q-17 -73 -16 -84Q-16 -100 0 -101Q15 -100 15 -86Q18 -84 16 -79Q15 -77 13 -77Q12 -71 8 -68Z');
const top=(w=.72)=>s('M-14 -93Q-9 -102 1 -102Q10 -101 14 -93',RIM,1.3,w);
const HAIR={
 spiky:()=>f('M-9 -70Q-16 -73 -16 -81Q-19 -83 -18 -88L-19 -93L-16 -92L-17 -97L-12 -96Q-7 -103 2 -100Q10 -101 13 -94L16 -95L15 -89Q17 -85 14 -80Q16 -77 12 -74L8 -68Z')+s('M-17 -97L-12 -96Q-7 -102 -1 -100Q9 -102 13 -94',RIM,1.25,.74),
 smooth:()=>skull+top(),
 curly:()=>skull+[[-15,-88,6],[-14,-96,6.5],[-7,-102,7],[2,-104,7],[10,-100,6.5],[15,-92,6]].map(a=>o(...a)).join('')+s('M-19 -99Q-15 -103 -13 -101Q-12 -109 -6 -108Q-2 -112 3 -110Q9 -111 11 -106Q17 -106 17 -99',RIM,1.25,.74),
 cap:()=>skull+f('M-17 -86Q-18 -104 0 -105Q17 -104 16 -87Q0 -92 -17 -86Z','#1f4263')+f('M-16 -89Q-29 -89 -32 -84Q-24 -82 -15 -85Z','#1a3853')+o(0,-105,1.7,'#1f4263')+s('M-15 -96Q-10 -104 0 -105Q10 -104 14 -97',RIM,1.3,.7)+s('M0 -104V-90','#0d2438',1,.8),
 turban:()=>skull+f('M-18 -84Q-23 -103 -5 -109Q16 -112 19 -95Q20 -88 16 -83Q0 -92 -18 -84Z','#6b2f3f')+s('M-18 -89Q-4 -104 14 -106M-19 -95Q-10 -106 3 -109M-13 -87Q4 -98 18 -97','#4a1f2c',1.5,.9)+s('M-18 -99Q-10 -109 1 -110Q13 -110 18 -99',RIM,1.3,.7),
 pony:()=>skull+f('M-13 -92Q-24 -92 -26 -80C-26 -68 -32 -62 -30 -54Q-29 -48 -24 -47C-27 -55 -18 -58 -17 -70Q-15 -78 -10 -82Z')+top()+s('M-16 -92Q-24 -91 -25 -79',RIM,1.2,.55)+o(-14,-88,2.2,'#d9604c'),
 bun:()=>skull+o(-3,-107,8.500)+top(.6)+s('M-10 -111Q-6 -116 0 -115Q4 -113 5 -109',RIM,1.2,.7),
 long:()=>f('M-17 -92Q-21 -66 -18 -40Q-9 -35 0 -37Q9 -35 17 -40Q20 -66 16 -90Q12 -103 0 -103Q-12 -103 -17 -92Z','#0a1019')+s('M-9 -88Q-12 -64 -9 -43M1 -90V-42M10 -87Q12 -64 9 -43','#5b6678',1,.22)+top(.74)+s('M-18 -86Q-20 -66 -18 -46',RIM,1.1,.4),
 bob:()=>f('M-17 -90Q-23 -74 -18 -64Q-8 -59 0 -61Q9 -59 17 -64Q22 -74 16 -89Q12 -103 0 -103Q-12 -103 -17 -90Z','#0a1019')+top(.74)+s('M-18 -84Q-21 -74 -18 -66',RIM,1.1,.45),
 braid:()=>skull+[[-2,-70,6],[-3,-61,5.600],[-2,-52.500,5.200],[-3,-44.500,4.700],[-2,-37.500,4]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r}" fill="#0b131e" stroke="#4b5667" stroke-width=".7" stroke-opacity=".5"/>`).join('')+o(-2,-32,2.300,'#ffc14d')+top()
};
const up=f('M15 -62Q21 -64 27 -69L39 -80L49 -99L50 -105L54 -109L61 -117Q64 -120 64 -116L58 -107L62 -105Q64 -102 59 -97L55 -94L50 -80Q49 -75 44 -69L28 -45L18 -49Z')+s('M21 -62L39 -79L49 -99M51 -105L62 -117','#ecb66b',1.25,.84);
const round=f('M14 -62Q38 -70 62 -62Q70 -59 69 -52Q66 -47 60 -50Q40 -55 20 -46Z')+s('M17 -63Q39 -70 61 -62',RIM,1.2,.55);
const T=['#040c15','#0a1626','#07111e','#0c1a2b'];
// x, size, hair, shoulders, options
const SET={
 boys:['Two boys',[[-27,1,'spiky','w',{arm:'round'}],[27,1,'cap','w',{arm:'up',tone:1}]]],
 girls:['Two girls',[[-25,.97,'pony','s'],[26,.97,'long','s',{arm:'up',tone:1}]]],
 love:['In love',[[-19,.96,'long','s',{tilt:7,tone:1}],[19,1,'smooth','w',{tilt:-6}]],'heart'],
 gang:['Friends group',[[-83,.9,'pony','s',{tone:1}],[-31,.96,'curly','w',{arm:'round'}],[22,.9,'bun','s',{tone:3}],[74,.96,'spiky','w',{arm:'up',tone:2}]]],
 lads:['Boys gang',[[-83,.95,'cap','w',{tone:1}],[-30,.98,'spiky','w',{arm:'round'}],[24,.95,'turban','w',{tone:3}],[77,.96,'curly','w',{arm:'up',tone:2}]]],
 ladies:['Girls gang',[[-81,.92,'long','s',{tone:1}],[-28,.95,'bun','s'],[24,.92,'braid','s',{tone:3}],[75,.93,'bob','s',{arm:'up',tone:2}]]],
 parents:['Family of four',[[-70,1.02,'smooth','w',{tone:1}],[-23,.64,'pony','s'],[17,.68,'spiky','w',{tone:2}],[66,.96,'long','s',{arm:'up',tone:3}]]],
 solo:['Just one',[[0,1.04,'curly','w',{arm:'up'}]]]
};
const one=([x,k,hair,shoulders,q={}])=>`<g transform="translate(${x} 0) scale(${k}) rotate(${q.tilt||0})">`+(q.arm==='round'?round:'')+(shoulders==='w'?wide:slim)(T[q.tone||0])+(q.arm==='up'?up:'')+HAIR[hair]()+'</g>';
const heart='<g class="far"><path d="M0 -112C-5 -121 -17 -117 -12 -107Q-9 -102 0 -96Q9 -102 12 -107C17 -117 5 -121 0 -112Z" transform="translate(0 -14)" fill="#ff7a6b"/></g>';
const draw=k=>SET[k][1].slice().sort((a,b)=>a[1]-b[1]>.2?1:b[1]-a[1]>.2?-1:0).map(one).join('')+(SET[k][2]?heart:'');
const at=[196,732,1.12];
return {has:k=>k in SET,names:k=>SET[k][0],keys:Object.keys(SET),
 place:k=>`<g class="pair" transform="translate(${at[0]} ${at[1]}) scale(${at[2]})">${draw(k)}</g>`,
 thumb:k=>{const xs=SET[k][1].map(a=>a[0]),l=Math.min(...xs)-36,r=Math.max(...xs)+(k==='love'?36:62);return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${l} -128 ${r-l} 130">${draw(k).replace(' class="far"','')}</svg>`},
 heads:k=>SET[k][1].map(([x,s,hair,,q={}])=>[at[0]+at[2]*(x+(q.tilt?Math.sin(q.tilt*Math.PI/180)*98*s:0)),at[1]-at[2]*s*({turban:106,curly:106,bun:112,cap:101}[hair]||97),s])}
})();
