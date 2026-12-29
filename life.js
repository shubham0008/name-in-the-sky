// Life in the sky while nothing else is happening: names in sparks, small far fireworks and
// windows that switch on and off. It shares the show's drawing code and rests in hidden tabs.
const LIFE=(()=>{
const GUESTS=['Mom','Priya','Dad','Coach','Didi','Sam','Maa','Rahul'];
let run=0,loop=0,poke=null;const size=[0,0];
function stop(){run++;poke=null;cancelAnimationFrame(loop)}
function start(step){
 stop();if(reduce.matches||step==='show')return;
 const G=glStart();if(!G)return;
 const mine=run,gl=G.gl;size[0]=size[1]=0;
 Promise.all([fontsReady(),tile()]).then(()=>{if(mine===run)live(G,gl,step,mine)})
}
function live(G,gl,step,mine){
 const w=stage.clientWidth,h=stage.clientHeight,ratio=Math.min(2,devicePixelRatio||1,Math.sqrt(4e6/(w*h))),B=SHOW.burst,extra=parseFloat(stage.style.getPropertyValue('--extra'))||0,ground=h-extra;
 size[0]=w;size[1]=h;canvas.hidden=false;canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);gl.viewport(0,0,canvas.width,canvas.height);
 const lit=['words','end'].includes(step),low=step==='why'?84*K:0,r=Math.random;
 const buffer=()=>({b:gl.createBuffer(),n:0}),load=(o,a,size)=>{gl.bindBuffer(gl.ARRAY_BUFFER,o.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.DYNAMIC_DRAW);o.n=a.length/size};
 const texture=src=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t};
 const quad=(x,y,rx,ry,i,uv)=>[[-1,-1],[1,-1],[-1,1],[-1,1],[1,-1],[1,1]].flatMap(([u,v])=>[x+u*rx,y+v*ry,uv?(u+1)/2:u,uv?(v+1)/2:v,...i]);
 // windows
 const wins=buffer(),glows=buffer(),far=buffer(),word=buffer(),wordHalo=buffer();let halo=null,town=null;
 if(!lit){const q=[];cityLamps.forEach(p=>{const y=ground+low+p.y;if(p.x>0&&p.x<w&&y<h-20)q.push(...quad(p.x,y,p.w*.5+11,p.h*.5+11,[r()*6.283,.1+r()*.22,0,0]))});load(wins,q,8);town=texture($('cityLit'))}
 // small fireworks far behind the houses
 let shells=[],next=.7,t=0,poked=-9;
 function shell(big,x,y,poke){
  const cols=big?big.map(rgb):[0,1].map(()=>rgb(colorSet[Math.floor(r()*6)])),rad=poke?Math.min(170,w*.3)*(.75+r()*.4):big?Math.min(150,w*.3):(lit?26:36)+r()*(lit?22:46),birth=t+.02,a=[];
  x=x??w*(r()<.5?.04+r()*.3:.66+r()*.3);y=y??ground+low-K*(lit?250:270)-r()*(lit?34:90);const m=poke?96:big?70:44,tails=poke?16:big?12:8;
  for(let i=0;i<m;i++){const z=1-2*(i+.5)/m,o=i*2.39996,f=Math.sqrt(1-z*z),v=rad*(.92+r()*.16);for(let j=0;j<tails;j++){const u=j/tails;a.push(x,y,Math.sin(o)*f*v,z*v,birth,u*.3,(poke?1.9:1.5)+r()*.5,big?30:12,Math.pow(1-u,1.3)*(j?.7:1)*(big?.8:lit?.6:.75),.6,big?h:ground+low-150*K,0,(poke?11:big?8:5)*(j?.6:1),r()*50,0,0,...cols[i%2])}}
  shells.push({birth,a,g:quad(x,y,rad*2,rad*2,[...cols[0].map(c=>c*(big?.3:.26)),birth],0)});shells=shells.filter(s=>t-s.birth<2.4).slice(-9);
  load(far,shells.flatMap(s=>s.a),19);load(glows,shells.flatMap(s=>s.g),8)
 }
 // the name being typed, or a guest name while the box is empty
 const slot=$('skyName');let shown='',spots=[],guest=Math.floor(r()*GUESTS.length),swap=0,typed='',due=0;
 function write(text){
  shown=text;const was=spots.length?spots:[],box=slot.getBoundingClientRect(),base=stage.getBoundingClientRect(),cy=box.top-base.top+box.height*.46;
  if(!text||box.height<30){spots=[];word.n=wordHalo.n=0;return}
  const look=theme({...data,to:text}),pal=look.palette.map(rgb),white=rgb('#fff6e2'),old=data.to;
  data.to=text;const n=layoutText({text,w,h:Math.ceil(cy+box.height),r,cy,pr:1.5,start:Math.min(w*.27,box.height*.95),max:170,tall:box.height*1.12,limit:Math.ceil(cy+box.height),step:w<700?2.4:3});data.to=old;
  const list=n.nodes.slice(0,5200);spots=list.map(p=>[p.x,p.y]);const a=[],born=t-B;
  list.forEach((p,i)=>{const f=was.length?was[Math.floor(i*was.length/list.length)]:[w/2+(r()-.5)*40,cy+60];a.push(f[0],f[1],p.x,p.y,0,0,0,0,1e6,1,0,born+r()*.12,p.rad*(w<700?3.7:4.6),r()*7,1,1,...(p.t<.16?white:pal[p.col%3]))});
  load(word,a,19);if(halo)gl.deleteTexture(halo);halo=texture(n.halo);load(wordHalo,quad(n.left+n.wide/2,n.top+n.tall/2,n.wide/2,n.tall/2,[born-.45,.5,0,0],1),8)
 }
 const bind=(prog,b,parts)=>{gl.useProgram(prog.p);for(let i=0;i<5;i++)gl.disableVertexAttribArray(i);gl.bindBuffer(gl.ARRAY_BUFFER,b);const s=parts.reduce((a,x)=>a+x[1],0)*4;let o=0;for(const [n,c] of parts){const l=gl.getAttribLocation(prog.p,n);if(l>=0){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,c,gl.FLOAT,false,s,o)}o+=c*4}gl.uniform2f(prog.u.u_size,w,h)};
 const Q=[['a_q',4],['a_i',4]],P=[['a_a',4],['a_b',4],['a_c',4],['a_d',4],['a_col',3]],cityH=324*K;
 gl.enable(gl.BLEND);gl.clearColor(0,0,0,0);
 const done=()=>{for(const o of [wins,glows,far,word,wordHalo])gl.deleteBuffer(o.b);if(halo)gl.deleteTexture(halo);if(town)gl.deleteTexture(town)};
 let zero=0,skip=false;
 function draw(now){
  if(mine!==run){done();return}
  loop=requestAnimationFrame(draw);zero=zero||now;
  if(!slot&&t-poked>2.6&&(skip=!skip))return; // half the frames are plenty for the quiet screens
  t=(now-zero)/1000;
  if(slot){
   const v=tidy($('to').value)||(many()?tr('everyone'):'');
   if(v!==typed){typed=v;due=t+.16;swap=t+1.4}
   if(due&&t>due){due=0;if(typed!==shown)write(typed)}
   if(!typed&&t>swap&&slot.offsetHeight&&document.activeElement!==$('to')){swap=t+3.4;write(GUESTS[guest++%GUESTS.length]);const b=slot.getBoundingClientRect(),s=stage.getBoundingClientRect(),pal=theme({...data,to:shown}).palette;shell([pal[0],pal[3]],w/2,b.top-s.top+b.height*.46)}
  }
  if(t>next&&step!=='why'){shell();next=t+(lit?2.6:1.5)+r()*2.2}
  gl.clear(gl.COLOR_BUFFER_BIT);const q=G.quads;gl.useProgram(q.p);gl.uniform1f(q.u.u_t,t);gl.uniform1f(q.u.u_dy,0);gl.uniform2f(q.u.u_fade,1e6,2e6);
  if(wins.n){bind(q,wins.b,Q);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(q.u.u_mode,3);gl.uniform4f(q.u.u_crop,(ground+low-cityH)/h,cityH/h,0,0);gl.bindTexture(gl.TEXTURE_2D,town);gl.drawArrays(gl.TRIANGLES,0,wins.n)}
  gl.blendFunc(gl.ONE,gl.ONE);
  if(glows.n){bind(q,glows.b,Q);gl.uniform1f(q.u.u_mode,0);gl.drawArrays(gl.TRIANGLES,0,glows.n)}
  if(wordHalo.n){bind(q,wordHalo.b,Q);gl.uniform1f(q.u.u_mode,2);gl.bindTexture(gl.TEXTURE_2D,halo);gl.drawArrays(gl.TRIANGLES,0,wordHalo.n)}
  gl.useProgram(G.points.p);gl.uniform1f(G.points.u.u_t,t);gl.uniform1f(G.points.u.u_px,ratio);gl.uniform1f(G.points.u.u_k,K);gl.uniform1f(G.points.u.u_pan,0);gl.uniform1f(G.points.u.u_top,0);
  for(const o of [far,word])if(o.n){bind(G.points,o.b,P);gl.drawArrays(gl.POINTS,0,o.n)}
 }
 loop=requestAnimationFrame(draw);
 poke=(x,y)=>{poked=t;const a=colorSet.slice(),i=Math.floor(r()*5);shell([a[i],a[(i+1+Math.floor(r()*3))%5]],x,y,true)}
}
// Stars that twinkle and a shooting star now and then, moved by the browser itself
function stars(){
 const box=$('twinkle');box.replaceChildren(...Array.from({length:16},(_,i)=>{const s=document.createElement('i');s.style.left=(4+(i*61.8)%93)+'%';s.style.top=(3+(i*37.3)%46)+'%';s.style.animationDelay=(-i*.73)+'s';s.style.animationDuration=(2.6+i%5*.7)+'s';return s}))
}
return {start,stop,stars,size,tap:(x,y)=>poke?(poke(x,y),true):false}
})();
