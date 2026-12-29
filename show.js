// The firework show. Every spark's path is worked out on the graphics chip from the time alone,
// so the page does almost no work per frame. Without WebGL, motion.js draws a simpler version.
const SHOW={burst:1.45,fall:5.7,settle:7.55,end:9};
// The camera follows the rocket up until only sky is left, then comes back down with the falling sparks
const glide=x=>x<=0?0:x>=1?1:x*x*x*(x*(6*x-15)+10);
const lookUp=t=>glide((t-.1)/1.5)-glide((t-SHOW.fall-.1)/1.75);
function tilt(px){
 for(const [id,k] of [['city',1],['props',1],['wall',1],['sky',1],['cinders',1],['clouds',.8],['stars',.42],['twinkle',.42],['shooting',.42],['moon',.3]])$(id).style.transform=px?'translate3d(0,'+(px*k).toFixed(1)+'px,0)':''
}
const steady=()=>tilt(0);
const SPOTS=[[.17,.30,.62],[.85,.24,1.05],[.10,.62,1.6],[.91,.60,2.0],[.27,.13,2.45],[.75,.14,2.75]];
const EVENTS=[{kind:'rocket',t:.05,len:SHOW.burst-.05,x:-.1},{kind:'shell',t:SHOW.burst},{kind:'string',t:SHOW.burst+.75,len:3.1,k:.8,x:-.35},
 ...SPOTS.flatMap(([x,,q])=>[{kind:'rocket',t:SHOW.burst+q-.62,len:.62,k:.4,x:x*2-1},{kind:'shell',t:SHOW.burst+q,k:.5,x:x*2-1}]),{kind:'sizzle',t:SHOW.fall+.1,len:1.7,k:.8}];
const VERT=`precision highp float;
uniform vec2 u_size;uniform float u_t,u_px,u_k,u_pan,u_top;
attribute vec4 a_a;attribute vec4 a_b;attribute vec4 a_c;attribute vec4 a_d;attribute vec3 a_col;
varying vec3 v_col;varying float v_a,v_hot;
float rnd(float n){return fract(sin(n*91.7)*43758.5);}
void main(){
 vec2 p;float size=a_d.x,seed=a_d.y,alpha=0.,hot=0.;
 if(a_d.z<.5){
  // A star thrown from a shell: a_a origin+throw, a_b birth,lag,life,gravity, a_c.x trail fade, a_c.y glitter, a_c.z floor
  float T=u_t-a_b.x,q=T-a_b.y,n=T/a_b.z;
  if(q>0.&&n<1.){
   float e=1.-exp(-2.7*q);
   p=a_a.xy+a_a.zw*e;p.y+=a_b.w*(q-(1.-exp(-1.6*q))/1.6);
   alpha=a_c.x*(1.-pow(n,2.2))*min(1.,T*14.);size*=mix(1.35,.75,n);
   float g=.35+.65*step(.45,rnd(seed+floor(u_t*18.)));
   alpha*=mix(1.,g,a_c.y*smoothstep(.4,.75,n));
   float fl=a_c.z-78.*u_k*(1.-smoothstep(62.,96.,abs(p.x-u_size.x*.5)/u_k));alpha*=1.-smoothstep(fl-80.,fl,p.y);
   hot=(1.-smoothstep(.0,.35,n))*a_c.x;
   p.y+=u_pan-u_top;
  }
 }else{
  // A spark of the name: a_a from+to, a_b landing x,y,curve,lag, a_c fall start,fall time,has a window,trail fade
  float T=u_t-a_c.w-${SHOW.burst.toFixed(2)};
  float r=rnd(seed),lag=a_b.w;
  if(T>0.){
   float k=1.-exp(-(3.6+r*2.4)*T),out1=k*(1.-k)*4.;
   float an=seed*6.283;
   p=mix(a_a.xy,a_a.zw,k)+vec2(cos(an),sin(an))*out1*(26.+r*64.);
   p.y+=u_pan-u_top;
   float tw=.8+.2*sin(u_t*3.1+seed*40.);
   float shine=exp(-pow((a_a.z/u_size.x-(-.15+(T-1.3)*.62))*9.,2.));
   alpha=min(1.,T*5.)*tw*.9;hot=max(1.-smoothstep(.3,1.5,T),shine);
   size*=1.+shine*.45;alpha+=shine*.5;
   float f=(u_t-lag-a_c.x)/a_c.y;
   if(f>0.){
    float g=min(f,1.),s=g*g*(3.-2.*g);
    p=vec2(mix(a_a.z,a_b.x,s)+sin(g*3.1416)*a_b.z,mix(a_a.w-u_top,a_b.y,g*g)+u_pan);
    hot=.5*(1.-g);
    if(a_c.z>.5){alpha=mix(.9,1.,g);size*=1.75;if(f>1.)alpha*=max(0.,1.-(f-1.)*5.);}
    else{alpha=pow(max(0.,1.-f),.9);size*=1.3;}
   }
   if(lag>0.){alpha*=(f>0.)?a_d.w:0.;hot*=.3;size*=.72;}
  }
 }
 if(alpha<.004){gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;v_a=0.;v_hot=0.;v_col=vec3(0.);return;}
 gl_Position=vec4(p.x/u_size.x*2.-1.,1.-p.y/u_size.y*2.,0.,1.);
 gl_PointSize=max(1.5,size*u_px);v_col=a_col;v_a=alpha;v_hot=hot;
}`;
const FRAG=`precision mediump float;varying vec3 v_col;varying float v_a,v_hot;
void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;
 float core=smoothstep(.42,.1,d),glow=(1.-d)*(1.-d)*.42;
 vec3 c=(mix(v_col,vec3(1.,.97,.9),core*(.1+.8*v_hot))*core+v_col*glow*1.25)*v_a;
 gl_FragColor=vec4(c,max(c.r,max(c.g,c.b)));}`;
// Soft round lights in the sky, and pieces of the lit town
const QV=`precision highp float;uniform vec2 u_size;uniform float u_dy;attribute vec4 a_q;attribute vec4 a_i;varying vec2 v_uv,v_t;varying vec4 v_i;
void main(){v_uv=a_q.zw;v_i=a_i;v_t=a_q.xy/u_size;gl_Position=vec4(a_q.x/u_size.x*2.-1.,1.-(a_q.y+u_dy)/u_size.y*2.,0.,1.);}`;
const QF=`precision highp float;uniform float u_t,u_mode;uniform vec4 u_crop;uniform sampler2D u_tex;uniform vec2 u_fade;varying vec2 v_uv,v_t;varying vec4 v_i;
void main(){float d=length(v_uv);
 if(u_mode<.5){float T=u_t-v_i.w;if(T<0.||d>1.)discard;float a=min(1.,T*9.)*exp(-T*2.3)*pow(1.-d,2.2);vec3 c=v_i.rgb*a;gl_FragColor=vec4(c,.4*max(c.r,max(c.g,c.b)));}
 else if(u_mode<1.5||u_mode>2.5){float a=u_mode>2.5?smoothstep(.3,.42,sin(u_t*v_i.y+v_i.x))*.9:smoothstep(0.,.34,u_t-v_i.x);vec2 e=smoothstep(vec2(1.),vec2(.45),abs(v_uv));
  float flare=u_mode>2.5?1.:1.+.55*exp(-max(0.,u_t-v_i.x)*4.);vec2 uv=vec2(v_t.x,(v_t.y-u_crop.x)/u_crop.y);
  gl_FragColor=vec4(min(vec3(1.),texture2D(u_tex,uv).rgb*flare),1.)*a*e.x*e.y;}
 else{float a=smoothstep(.55,1.2,u_t-v_i.x-${SHOW.burst.toFixed(2)})*(1.-smoothstep(u_fade.x,u_fade.y,u_t))*v_i.y;gl_FragColor=texture2D(u_tex,v_uv)*a;}}`;
let GLX;
function glStart(){
 if(GLX!==undefined)return GLX;
 try{
  const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,powerPreference:'high-performance'});
  if(!gl)return GLX=null;
  const make=(v,f)=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
   gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('link');
   const names={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;names[n]=gl.getUniformLocation(p,n)}return {p,u:names}};
  GLX={gl,points:make(VERT,FRAG),quads:make(QV,QF)};
  canvas.addEventListener('webglcontextlost',()=>{GLX=null;if(body.id==='show')openStep('words')});
 }catch(e){console.info('Simple fireworks:',e.message);GLX=null}
 return GLX
}
const mixc=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
function runShow(token){
 const G=glStart();if(!G)return false;
 const gl=G.gl,w=stage.clientWidth,h=stage.clientHeight,TOP=Math.round(332*K),sky=h*.94,r=rng(data.to),B=SHOW.burst;
 const name=layoutName(w,h,r,undefined,undefined,true),greet=layoutWish(w,h,r,name,undefined,true),cx=w/2,cy=name.cy,pal=theme(data).palette.map(rgb),gold=rgb('#ffce60'),white=rgb('#fff6e2');
 const small=w<700,R=Math.max(230,Math.min(760,Math.hypot(w,sky)*.47)),pts=[],glows=[];
 const all=[...pal,...(theme(data).colour==='auto'?colorSet.map(rgb):[])];
 const star=(x,y,dx,dy,birth,lag,life,grav,fade,glit,size,col,floor=h+TOP+400)=>pts.push(x,y,dx,dy,birth,lag,life,grav,fade,glit,floor,0,size,r()*50,0,0,...col);
 // A rising shell, seen as the embers it leaves behind
 function rocket(x0,x1,y1,start,dur,size,col,y0=h+30){
  const n=small?120:190;
  for(let i=0;i<n;i++){const s=i/n,e=1-Math.pow(1-s,1.9),x=x0+(x1-x0)*e+Math.sin(s*19)*1.6,y=y0+(y1-y0)*e;
   star(x,y,(r()-.5)*16,8+r()*22,start+s*dur,0,.28+r()*.5,34,.95,.3,size*(.6+r()*.55),i%3?col:white)}
 }
 // A round shell: stars on a sphere, each with a tail
 function shell(x,y,rad,birth,count,tails,span,life,grav,cols,size,glit){
  for(let i=0;i<count;i++){
   const z=1-2*(i+.5)/count,a=i*2.39996+r()*.3,f=Math.sqrt(1-z*z),v=rad*(.93+r()*.14),col=cols[i%cols.length],near=.74+.26*Math.cos(a)*f;
   for(let j=0;j<tails;j++){const u=Math.pow(j/tails,1.35);star(x,y,Math.sin(a)*f*v,z*v,birth,u*span,life*(.86+r()*.14),grav,Math.pow(1-u,1.25)*near*(j?.8:1),glit,j?size*(.66-.34*u):size,j<2?mixc(col,white,.3):col)}
  }
 }
 const light=(x,y,rad,col,t,k)=>glows.push([x,y,rad,col.map(c=>c*k),t]);
 // 1. One bright shell climbs from behind the roofs
 rocket(cx-Math.min(120,w*.3),cx,cy,.05,B-.05,small?15:19,gold,h-200*K+TOP);
 // 2. It opens across the whole sky: a golden willow, a coloured heart, then a crackle
 shell(cx,cy,R,B,small?170:260,small?34:44,.62,3.7,52,[gold,gold,pal[1],gold],small?13:16,1);
 shell(cx,cy,R*.6,B+.04,small?90:140,18,.3,2.1,34,[pal[0],pal[3],pal[1]],small?13:16,0);
 light(cx,cy,Math.max(w,h)*.9,[1,.55,.22],B,.6);light(cx,cy,R*.7,[1,.86,.6],B,.8);
 for(let i=0;i<(small?130:220);i++){const a=r()*6.283,d=R*(.45+.62*Math.sqrt(r()));star(cx+Math.cos(a)*d,cy+Math.sin(a)*d*.95+18,0,0,B+1.15+r()*1.5,0,.16+r()*.16,0,1,0,small?12:15,white)}
 // 3. More shells answer from both sides while the name hangs there
 SPOTS.forEach(([sx,sy,t],i)=>{
  const x=w*sx,y=Math.max(46,sky*sy),rad=R*(small?.5:.4+r()*.12),c=all[(i*2+1)%all.length],c2=all[(i*2+4)%all.length];
  rocket(x+(sx<.5?1:-1)*w*.06,x,y,B+t-.62,.62,small?10:13,c);
  shell(x,y,rad,B+t,small?90:130,small?18:24,.42,2.1,40,[c,c,i%2?c2:white],small?11.5:14,.7);
  shell(x,y,rad*.45,B+t+.03,small?26:40,8,.2,1.3,26,[c2],small?11:14,0);
  light(x,y,rad*1.9,c,B+t,.42)
 });
 // 4. The name itself, and its fall onto the windows
 const lamps=cityLamps.map(p=>({...p,y:h+p.y})).filter(p=>p.x>1&&p.x<w&&p.y<h-113*K).sort((p,q)=>p.y-q.y),nodes=name.nodes,order=nodes.map((_,i)=>i);
 for(let i=order.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 const quads=[],pushQuad=(x,y,rx,ry,i)=>{for(const [u,v] of [[-1,-1],[1,-1],[-1,1],[-1,1],[1,-1],[1,1]])quads.push(x+u*rx,y+v*ry,u,v,...i)};
 glows.forEach(([x,y,rad,c,t])=>pushQuad(x,y,rad,rad,[...c,t]));const nGlow=glows.length*6;
 order.forEach((id,i)=>{
  const p=nodes[id],home=lamps.length?lamps[i%lamps.length]:{x:p.x,y:h-150*K},first=lamps.length&&i<Math.max(lamps.length,small?90:120);
  const start=SHOW.fall+(first?.55*home.y/h+r()*.45:r()*.75),dur=first?.95+r()*.35:.7+r()*.5,seed=r()*7,curve=(r()-.5)*(small?70:150);
  const col=p.t<.16?white:pal[p.col%3],size=p.rad*(small?5:5.8),lx=home.x+(first?0:(r()-.5)*90),ly=home.y-(first?0:r()*60);
  if(first)home.on=Math.min(home.on??99,start+dur);
  for(let j=0,m=first?14:1;j<m;j++)pts.push(cx,cy,p.x,p.y,lx,ly,curve,j*.022,start,dur,first?1:0,p.t*.12,first&&j?size*1.15:size,seed,1,j?Math.pow(1-j/m,1.5)*.8:1,...col)
 });
 // The wish writes itself under the name, left to right, and falls with it
 greet.nodes.forEach(p=>{const home=lamps.length?lamps[Math.floor(r()*lamps.length)]:p;pts.push(p.x-26-r()*30,p.y+(r()-.5)*44,p.x,p.y,home.x+(r()-.5)*90,home.y-r()*60,(r()-.5)*70,0,SHOW.fall+r()*.7,.7+r()*.5,0,1.35+p.x/w*.95,p.rad*(small?3.5:4.3),r()*7,1,1,...(p.t<.4?white:gold))});
 lamps.forEach(p=>pushQuad(p.x,p.y,p.w*.5+13,p.h*.5+13,[p.on??SHOW.settle-.4,0,0,0]));const nLamp=lamps.length*6;
 for(const [q,late] of [[name,0],[greet,1.5]])pushQuad(q.left+q.wide/2,q.top+q.tall/2,q.wide/2,q.tall/2,[late,late?.5:.62,0,0]);
 // Send it all to the graphics chip once
 let ratio=Math.min(2,devicePixelRatio||1,gl.getParameter(gl.MAX_TEXTURE_SIZE)/w);if(w*h*ratio*ratio>5.2e6)ratio=Math.sqrt(5.2e6/(w*h));
 LIFE.stop();
 const resize=()=>{canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);gl.viewport(0,0,canvas.width,canvas.height)};resize();
 const buf=a=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);return b};
 const tex=src=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t};
 const pb=buf(pts),qb=buf(quads),nPts=pts.length/19,town=tex($('cityLit')),halo=tex(name.halo),halo2=tex(greet.halo),cityH=324*K;
 const bind=(prog,b,list)=>{gl.useProgram(prog.p);for(let i=0;i<5;i++)gl.disableVertexAttribArray(i);gl.bindBuffer(gl.ARRAY_BUFFER,b);const stride=list.reduce((a,x)=>a+x[1],0)*4;let off=0;for(const [n,c] of list){const l=gl.getAttribLocation(prog.p,n);if(l>=0){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,c,gl.FLOAT,false,stride,off)}off+=c*4}gl.uniform2f(prog.u.u_size,w,h)};
 gl.enable(gl.BLEND);gl.clearColor(0,0,0,0);
 function paint(t){
  gl.clear(gl.COLOR_BUFFER_BIT);
  const pan=TOP*lookUp(t),q=G.quads;bind(q,qb,[['a_q',4],['a_i',4]]);gl.uniform1f(q.u.u_dy,pan);gl.uniform1f(q.u.u_t,t);gl.uniform2f(q.u.u_fade,SHOW.fall-.1,SHOW.fall+.7);
  if(t>SHOW.fall){gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(q.u.u_mode,1);gl.uniform4f(q.u.u_crop,(h-cityH)/h,cityH/h,0,0);gl.bindTexture(gl.TEXTURE_2D,town);gl.drawArrays(gl.TRIANGLES,nGlow,nLamp)}
  gl.uniform1f(q.u.u_dy,pan-TOP);gl.blendFunc(gl.ONE,gl.ONE);gl.uniform1f(q.u.u_mode,0);gl.drawArrays(gl.TRIANGLES,0,nGlow);
  // the soft light behind the letters: uv runs 0 to 1 here
  gl.uniform1f(q.u.u_mode,2);gl.bindTexture(gl.TEXTURE_2D,halo);gl.drawArrays(gl.TRIANGLES,nGlow+nLamp,6);gl.bindTexture(gl.TEXTURE_2D,halo2);gl.drawArrays(gl.TRIANGLES,nGlow+nLamp+6,6);
  bind(G.points,pb,[['a_a',4],['a_b',4],['a_c',4],['a_d',4],['a_col',3]]);gl.uniform1f(G.points.u.u_t,t);gl.uniform1f(G.points.u.u_px,ratio);gl.uniform1f(G.points.u.u_k,K);gl.uniform1f(G.points.u.u_pan,pan);gl.uniform1f(G.points.u.u_top,TOP);gl.drawArrays(gl.POINTS,0,nPts)
 }
 // halo corners use texture coordinates
 {const at=(nGlow+nLamp)*8,view=new Float32Array(quads.slice(at));for(let i=0;i<12;i++){view[i*8+2]=(view[i*8+2]+1)/2;view[i*8+3]=(view[i*8+3]+1)/2}gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferSubData(gl.ARRAY_BUFFER,at*4,view)}
 const done=()=>{gl.deleteBuffer(pb);gl.deleteBuffer(qb);gl.deleteTexture(town);gl.deleteTexture(halo);gl.deleteTexture(halo2)};
 paint(B+.5);paint(0); // warm up before the clock starts
 if(sound&&wake())trackOf('show',EVENTS,SHOW.end+1.4);
 let zero=0,prev=0,slow=0,lit=false;
 function draw(now){
  if(episode!==token){done();return}
  if(!zero){zero=prev=now;showBegan=performance.now();playShow(0)}
  const t=(now-zero)/1000,gap=now-prev;prev=now;
  if(gap>40&&t>.2&&++slow===12&&ratio>1){ratio=Math.max(1,ratio*.7);resize();slow=0} // below 25 frames a second: a slow phone gets a slightly softer picture instead of a jerky one
  if(!lit&&t>SHOW.settle){lit=true;city.className='lit ready'}
  if(t>SHOW.end){steady();done();openStep('words');return}
  tilt(TOP*lookUp(t));paint(t);frame=requestAnimationFrame(draw)
 }
 frame=requestAnimationFrame(draw);return true
}
