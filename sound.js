// Firecracker sounds, worked out from how real ones behave: a pressure crack about a
// millisecond long, a short burst of noise, then softer copies bouncing off the buildings.
// The whole show is mixed into one stereo track, so sound and picture stay together.
const SOUND=(()=>{
const TAU=Math.PI*2;
function seeded(n){return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)}
function low(a,sr,hz){const k=1-Math.exp(-TAU*hz/sr);let y=0;for(let i=0;i<a.length;i++)a[i]=y+=k*(a[i]-y);return a}
function high(a,sr,hz){const k=1-Math.exp(-TAU*hz/sr);let y=0;for(let i=0;i<a.length;i++){y+=k*(a[i]-y);a[i]-=y}return a}
function peak(a,to=1){let m=0;for(const v of a)m=Math.max(m,Math.abs(v));if(m)for(let i=0;i<a.length;i++)a[i]*=to/m;return a}
// One cracker. size 0.4 is a tiny one on a string, 1 a loud single, far softens it
function crack(sr,z,size,far){
 const a=new Float32Array(Math.ceil(sr*(.16+.2*size))),tau=.00035+.0006*size,w=new Float32Array(a.length);
 for(let i=0;i<a.length;i++)w[i]=z()*2-1;
 const body=low(low(w.slice(),sr,750-300*size),sr,1500),snap=high(w.slice(),sr,900);
 for(let i=0;i<a.length;i++){const t=i/sr;
  a[i]=(1-t/tau)*Math.exp(-t/tau)*1.1+snap[i]*Math.exp(-t/(.0022+.002*size))*.75+snap[i]*Math.exp(-t/(.012+.014*size))*.3+body[i]*Math.exp(-t/(.012+.02*size))*1.15*size}
 return peak(high(low(low(a,sr,far),sr,far*1.6),sr,110))
}
// A shell opening high above: a round, soft thump with air in it
function thump(sr,z,size){
 const a=new Float32Array(Math.ceil(sr*1.3)),w=new Float32Array(a.length);for(let i=0;i<a.length;i++)w[i]=z()*2-1;
 const deep=low(low(w.slice(),sr,120),sr,240),mid=low(high(w.slice(),sr,160),sr,900);
 for(let i=0;i<a.length;i++){const t=i/sr,at=1-Math.exp(-t/.0012);
  a[i]=at*((1-t/.0042)*Math.exp(-t/.0042)*.9+deep[i]*Math.exp(-t/(.07+.05*size))*1.9*size+mid[i]*Math.exp(-t/.03)*1.5+mid[i]*Math.exp(-t/.14)*.3)}
 return peak(high(low(a,sr,3400),sr,75))
}
function track(events,seconds,sr,seed=2027){
 const z=seeded(seed),n=Math.ceil(seconds*sr),L=new Float32Array(n),R=new Float32Array(n);
 for(let i=0;i<8;i++)z();
 const small=Array.from({length:9},(_,i)=>crack(sr,z,.32+.05*i,5200+z()*2600)),single=Array.from({length:4},()=>crack(sr,z,.95,6200)),shells=[thump(sr,z,1),thump(sr,z,.7),thump(sr,z,.62)];
 const put=(a,t,gain,x)=>{const at=Math.floor(t*sr),l=gain*Math.cos((x+1)*Math.PI/4),r=gain*Math.sin((x+1)*Math.PI/4),end=Math.min(a.length,n-at);if(at<0)return;for(let i=0;i<end;i++){L[at+i]+=a[i]*l;R[at+i]+=a[i]*r}};
 const pick=a=>a[Math.floor(z()*a.length)];
 // Glittering stars: hundreds of dry little ticks that thin out
 const sizzle=(t,len,k,x)=>{const m=Math.floor(150*len);for(let i=0;i<m;i++){const at=t+len*Math.pow(z(),1.5),q=4+Math.floor(z()*14),a=new Float32Array(Math.ceil(sr*.004));for(let j=0;j<a.length;j++)a[j]=(z()*2-1)*Math.exp(-j/q);put(a,at,k*(.15+.85*z()*z()),Math.max(-1,Math.min(1,x+(z()-.5)*1.3)))}};
 for(const e of events){const k=e.k??1,x=e.x??0;
  if(e.kind==='shell'){const big=k>.8;put(big?shells[0]:shells[1+Math.floor(z()*2)],e.t,k*.8,x*.7);put(pick(single),e.t+.002,k*.75,x*.7);sizzle(e.t+(big?.55:.3),big?2:1,big?.3:.2,x)}
  else if(e.kind==='crack')put(pick(single),e.t,k*.8,x);
  else if(e.kind==='string'){let t=e.t;while(t<e.t+e.len){const p=(t-e.t)/e.len,shape=Math.min(1,p*5)*Math.min(1,(1-p)*3.5);put(pick(small),t,k*shape*(.3+.7*z()),Math.max(-1,Math.min(1,x+(z()-.5)*.5)));if(z()<.07)put(pick(single),t+.01,k*shape*.75,x);t+=.018+.085*z()*z()+(z()<.06?.12:0)}}
  else if(e.kind==='rocket'){const m=Math.ceil(e.len*sr),a=new Float32Array(m);let y=0,y2=0,f=0;for(let i=0;i<m;i++){const p=i/m,w=z()*2-1,hz=700+2300*Math.sin(p*Math.PI*.6),c=1-Math.exp(-TAU*hz/sr);y+=c*(w-y);y2+=.05*(y-y2);f+=.004*(z()-.5-f*.4);a[i]=(y-y2)*Math.pow(Math.sin(Math.PI*Math.min(1,p*.93+.05)),1.3)*(1+f*6)*(1-.55*p)}put(peak(a),e.t,k*.13,x)}
  else if(e.kind==='sizzle')sizzle(e.t,e.len,k*.22,x)
 }
 // Echoes from the houses, each one duller than the last, left and right a little apart
 for(const [ch,taps] of [[L,[[.083,.26,2100],[.191,.17,1300],[.347,.1,850],[.56,.055,600]]],[R,[[.097,.25,2000],[.173,.18,1400],[.371,.095,800],[.61,.05,560]]]]){
  const dry=ch.slice();for(const [d,g,hz] of taps){const c=low(dry.slice(),sr,hz),o=Math.floor(d*sr);for(let i=o;i<n;i++)ch[i]+=c[i-o]*g*1.15}
 }
 // Keep the loud moments comfortable: a gentle limiter, then a soft ceiling
 let env=0;const up=1-Math.exp(-1/(sr*.0004)),down=1-Math.exp(-1/(sr*.16));
 for(let i=0;i<n;i++){const v=Math.max(Math.abs(L[i]),Math.abs(R[i]));env+=(v>env?up:down)*(v-env);const g=env>.6?Math.pow(.6/env,.5):1;L[i]=Math.tanh(L[i]*g*1.7)*.95;R[i]=Math.tanh(R[i]*g*1.7)*.95;const tail=(n-i)/(sr*.5);if(tail<1){L[i]*=tail;R[i]*=tail}}
 return [L,R]
}
return {track}
})();
if(typeof module!=='undefined')module.exports=SOUND;
