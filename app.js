const $=id=>document.getElementById(id), stage=$('stage'),copy=$('copy'),actions=$('actions'),city=$('city'),modal=$('modal'),body=document.body;
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
let canvas=$('sparks');
function startLang(){try{const s=localStorage.getItem('lang');if(LANGS.some(x=>x[0]===s))return s}catch{}const n=(navigator.language||'').slice(0,2);return LANGS.some(x=>x[0]===n)?n:'en'}
let data={to:'',message:'',from:'',lang:startLang(),group:'0'},role='maker',sound=true,frame,episode=0,ac,delayId,timer,pinned=false;
// Counts letters the way people do: a letter with its vowel signs is one. Browsers without a segmenter use the pattern.
const segments=window.Intl&&Intl.Segmenter?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null;
const letters=t=>segments?Array.from(segments.segment(t),x=>x.segment):t.match(/\P{M}(?:\p{M}|\u200d\P{M})*|\p{M}+/gu)||[],len=t=>letters(t).length;
// Drops control and direction-override characters. Keeps the joiners Indian scripts need.
const tidy=t=>t.replace(/[\u0000-\u001f\u007f\u200b\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim();
const escapeText=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const langIndex=d=>Math.max(0,LANGS.findIndex(x=>x[0]===d.lang));
const langOf=d=>langIndex(d)||(/[\u0900-\u097F]/.test(d.to+d.message)?1:0); // older Hindi notes carry no language
const fillIn=(t,v)=>t.replace(/\{(\w)\}/g,(_,x)=>v[x]??'');
const tr=(key,v={})=>fillIn(WORDS[key][langIndex(data)],v);
const nameOf=(kind,key)=>NAMES[kind][key][langIndex(data)];
const comma=d=>({ar:'،',ja:'、'})[LANGS[langOf(d)][0]]||',';
const wish=d=>WORDS.wish[langOf(d)],many=()=>data.group==='1';
const colorSet=['#ff5c48','#ff9b46','#ffce60','#7ee28c','#62b0ff','#fff6e2'];
const uri=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s).replaceAll("'","%27");
$('stars').style.backgroundImage='url("'+uri(ART.stars)+'")';
$('cinders').style.backgroundImage='url("'+uri(ART.embers)+'")';
function dateStamp(){const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)} // the sender's own date
function countdown(){
 const s=Math.ceil((new Date(2027,0,1)-Date.now())/1000);
 if(s<1)return wish(data)+' 2027';
 const d=Math.floor(s/86400),two=v=>String(Math.floor(v)).padStart(2,'0');
 return tr('left',{t:(d?d+' '+tr(d===1?'day':'days')+' ':'')+two(s%86400/3600)+':'+two(s%3600/60)+':'+two(s%60)})
}
// The town is drawn once into two pictures, dark and lit. Live shapes were too slow to redraw.
let cityKey='',cityLamps=[],cityReady=Promise.resolve();
const lampCache={};
const dim=svg=>svg.replace('<defs>','<style>.lamp,.far,.bulb{opacity:0}.pair{filter:brightness(1.16)}</style><defs>');
function lampsOf(id,svg){
 if(lampCache[id])return lampCache[id];
 const box=document.createElement('div');box.className='measure';box.innerHTML=svg.replaceAll('id="','id="m-').replaceAll('url(#','url(#m-');body.append(box);
 const o=box.firstElementChild.getBoundingClientRect();
 const list=Array.from(box.querySelectorAll('.lamp'),el=>{const q=el.firstElementChild.getBoundingClientRect();return {x:q.left-o.left+q.width/2,y:q.top-o.top+q.height/2,w:q.width,h:q.height}});
 box.remove();return lampCache[id]=list
}
function tile(){
 const w=stage.clientWidth,ratio=Math.min(2,devicePixelRatio||1,4096/w),{pair,city:place}=choices(data),key=[w,K,ratio,pair,place].join();
 if(key===cityKey)return cityReady;
 cityKey=key;
 const side=Math.max(0,Math.ceil((w/K-390)/780)),tw=390*K,th=324*K,centre=customTown(data),edge=sideTown(data);
 cityReady=(async()=>{
  const load=async svg=>{const im=new Image();im.src=uri(svg.replace(/width="(\d+)" height="(\d+)"/,(_,x,y)=>'width="'+Math.ceil(x*K*ratio)+'" height="'+Math.ceil(y*K*ratio)+'"'));await im.decode();return im};
  const [cl,cd,rl,rd]=await Promise.all([centre,dim(centre),...(side?[edge,dim(edge)]:[])].map(load));
  if(key!==cityKey)return cityReady;
  const lamps=[],base=lampsOf(place,centre),more=side?lampsOf(place+'-side',edge):[];
  for(const [id,mid,rep] of [['cityDark',cd,rd],['cityLit',cl,rl]]){
   const el=$(id),c=el.getContext('2d');el.width=Math.round(w*ratio);el.height=Math.round(th*ratio);c.scale(el.width/w,el.height/th);
   for(let i=-side;i<=side;i++){
    const x=(w-tw)/2+i*tw,s=i%2?.89:1,y=th*.6543*(1-s);
    c.drawImage(i?rep:mid,x,y,tw+.5,th*s);
    if(id==='cityLit')for(const p of i?more:base)lamps.push({x:x+p.x*K,y:y+p.y*K*s-th,w:p.w*K,h:p.h*K*s})
   }
  }
  cityLamps=lamps;city.classList.add('ready')
 })().catch(()=>{cityKey=''});
 return cityReady
}
// Language menu, on the first page and when a link is opened
function langPicker(){
 const box=document.createElement('label');box.className='langs';
 box.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17"/></svg><select aria-label="'+tr('language')+'">'+LANGS.map(([v,n])=>'<option value="'+v+'" lang="'+v+'"'+(v===data.lang?' selected':'')+'>'+n+'</option>').join('')+'</select>';
 box.lastChild.onchange=e=>{sync();data.lang=e.target.value;try{localStorage.setItem('lang',data.lang)}catch{}count('menu/'+data.lang);openStep(body.id)};
 $('top').firstChild.replaceWith(box)
}
// One person, or a whole group: two buttons in one capsule, centred over the box.
// A group starts as "Everyone". The box stays empty, so typing a name simply replaces it.
const FACE=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="#0b1a2e" stroke-width="1"/><circle cx="'+(x-r*.36)+'" cy="'+(y-r*.18)+'" r="'+r*.15+'" fill="#3a2205"/><circle cx="'+(x+r*.36)+'" cy="'+(y-r*.18)+'" r="'+r*.15+'" fill="#3a2205"/><path d="M'+(x-r*.46)+' '+(y+r*.2)+'Q'+x+' '+(y+r*.78)+' '+(x+r*.46)+' '+(y+r*.2)+'" fill="none" stroke="#3a2205" stroke-width="'+r*.17+'" stroke-linecap="round"/>';
const FACES={0:'<svg viewBox="0 0 22 22" width="22" height="22" aria-hidden="true">'+FACE(11,11,9.5,'#ffce60')+'</svg>',1:'<svg viewBox="0 0 38 22" width="38" height="22" aria-hidden="true">'+FACE(8.500,12.500,7.500,'#ffa978')+FACE(29.500,12.500,7.500,'#8ed0ff')+FACE(19,10.500,9,'#ffce60')+'</svg>'};
function forWho(){
 const input=$('to'),label=copy.querySelector('label[for=to]'),row=document.createElement('div');row.className='forwho';row.setAttribute('role','group');row.setAttribute('aria-label',tr('whoFor'));label.className='hush';label.before(row);
 const show=()=>{for(const b of row.children)b.setAttribute('aria-pressed',b.value===data.group);label.textContent=tr(many()?'groupName':'theirName');input.placeholder=tr(many()?'everyone':'typeName')};
 if(many()&&WORDS.everyone.includes(input.value))input.value='';
 for(const [v,key] of [['0','one'],['1','many']]){
  const b=document.createElement('button');b.type='button';b.value=v;b.innerHTML=FACES[v]+'<span>'+tr(key)+'</span>';
  b.onclick=()=>{
   if(data.group===v)return;data.group=v;if(WORDS.everyone.includes(input.value))input.value='';show();
   // a group gets friends on the terrace, one person gets the pair, unless someone already chose who sits there
   const who=choices(data).pair,next=many()&&who==='friends'?'gang':!many()&&who==='gang'?'friends':who;
   if(next!==who){data.pair=next;applyTheme();tile().then(()=>{if(body.id==='who')LIFE.start('who')})}
  };row.append(b)
 }
 show()
}
// Counts visits and choices, never names or anything people write themselves. Cookie-free.
// Numbers are at skynames.goatcounter.com. Empty COUNTER to switch it off. Open the site once with ?skip-me to leave your own visits out.
const COUNTER='skynames';
const waiting=[];let counting=false;
function skipMe(){try{if(/[?&]skip-me\b/.test(location.search))localStorage.setItem('skip-me','1');return localStorage.getItem('skip-me')==='1'}catch{return false}}
function count(name,visit){
 if(!COUNTER||location.hostname!=='skynames.in'||skipMe())return;
 const q=new URLSearchParams({p:name,s:[screen.width,screen.height,devicePixelRatio||1].join(),rnd:Math.random().toString(36).slice(2)});if(visit)q.set('r',document.referrer);else q.set('e','true');
 waiting.push('https://'+COUNTER+'.goatcounter.com/count?'+q);if(!counting)sendNext()
}
// A few a second at most, because the free service turns away faster bursts
function sendNext(){const next=waiting.shift();counting=!!next;if(next){new Image().src=next;setTimeout(sendNext,320)}}
function countChoices(){
 const line=BOOK.find(x=>x[2]===data.message),c=choices(data);
 count('made/'+(many()?'group':'person'));count(line?'line/'+line[0]+'/'+line[1]+'/'+line[2].slice(0,60):'line/own words');
 count('language/'+c.lang);count('city/'+c.city);count('people/'+c.pair);count('colour/'+c.colour);for(const x of c.extras)count('sticker/'+x)
}
const status=$('status'); // sits inside an open panel, so a note is never hidden behind it
function toast(t){clearTimeout(timer);(modal.open?modal:body).append(status);
 // on the last screen it sits just above the wall, clear of the words
 status.style.bottom=body.id==='end'&&!modal.open?Math.max(12,innerHeight-actions.getBoundingClientRect().top+6)+'px':'';status.textContent=t;timer=setTimeout(()=>status.textContent='',3600)}
function btn(parent,label,fn,style='primary'){
 const b=document.createElement('button');b.className='btn '+style;b.textContent=label;b.onclick=fn;parent.append(b);return b
}
function audioButton(label){
 const el=btn($('top'),'',()=>{sound=!sound;update();if(sound){if(!wake()){sound=false;update();toast(tr('noSound'));return}if(body.id==='show')playShow((performance.now()-showBegan)/1000);else sample()}else hush()},'icon'+(label?' pill':''));
 function update(){el.innerHTML='<img alt="" src="'+uri(ART[sound?'on':'off'])+'">'+(label?'<span>'+tr(sound?'soundOn':'soundOff')+'</span>':'');el.setAttribute('aria-label',tr('sound'));el.setAttribute('aria-pressed',sound);el.title=tr(sound?'soundOn':'soundOff')}
 update()
}
let showBegan=0,playing=null;const tracks={};
function wake(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();return true}catch{return false}}
function trackOf(name,events,seconds){
 if(!tracks[name]){const [l,r]=mixed[name]||SOUND.track(events,seconds,44100),b=ac.createBuffer(2,l.length,44100);b.getChannelData(0).set(l);b.getChannelData(1).set(r);tracks[name]=b}
 return tracks[name]
}
const mixed={};
function mixAhead(){
 if(!sound||mixed.show||tracks.show)return;
 const work=()=>{if(sound&&!mixed.show&&!tracks.show)mixed.show=SOUND.track(EVENTS,SHOW.end+1.4,44100)};
 window.requestIdleCallback?requestIdleCallback(work,{timeout:2500}):setTimeout(work,900)
}
function hush(){try{playing?.stop()}catch{}playing=null}
function play(buffer,from){hush();if(from>=buffer.duration)return;playing=ac.createBufferSource();playing.buffer=buffer;playing.connect(ac.destination);playing.start(0,Math.max(0,from))}
function sample(){play(trackOf('sample',[{kind:'string',t:.03,len:.7,k:.8},{kind:'crack',t:.82}],1.9),0);setTimeout(()=>{if(sound)trackOf('show',EVENTS,SHOW.end+1.4)},900)}
function playShow(from){if(!sound||!wake())return;const t0=performance.now(),b=trackOf('show',EVENTS,SHOW.end+1.4);play(b,from+(performance.now()-t0)/1000)}
function sync(){
 if($('to'))data.to=$('to').value;
 if($('from')){data.from=$('from').value;data.message=$('message').value.replace(/\s+/g,' ')}
}
function valid(id,msg){
 const el=$(id),error=$(id+'Error'),ok=el.value.trim().length>0&&len(el.value)<=(id==='message'?140:24);
 el.setAttribute('aria-invalid',!ok);error.hidden=ok;error.textContent=ok?'':el.value.trim()?tr('limit',{n:id==='message'?140:24}):msg;
 if(!ok)el.focus();return ok
}
function field(id,label,hint){
 const multi=id==='message',tag=multi?'textarea':'input',n=multi?140:24;
 return '<div class="entry"><label for="'+id+'">'+(multi?'<span class="meter" id="meter"></span>':'')+label+'</label><'+tag+' class="field" id="'+id+'" dir="auto" autocomplete="off" '+(multi?'':'autocapitalize="words" enterkeyhint="'+(id==='to'?'next':'go')+'" ')+'aria-describedby="'+id+'Error'+(multi?' meter':'')+'" placeholder="'+hint+'">'+(multi?'</textarea>':'')+'<span role="alert" id="'+id+'Error" hidden class="error"></span></div>'
}
let K=1;
function fitHeight(){
 const h=innerHeight;K=Math.max(.5,Math.min(1,h/760));const root=document.documentElement;
 root.style.setProperty('--k',K);root.classList.toggle('short',K<1);root.classList.toggle('flat',h<480&&innerWidth>h)
}
fitHeight();
// Shrinks a heading until its longest word fits, so names never split in the middle
function fitWords(){
 const el=copy.querySelector('h1');if(!el)return;
 el.style.fontSize='';el.style.overflowWrap='normal';
 let size=parseFloat(getComputedStyle(el).fontSize);
 while(size>17&&el.scrollWidth>el.clientWidth)el.style.fontSize=(--size)+'px';
 el.style.overflowWrap=''
}
function fitShelf(){
 if(body.classList.contains('typing'))return;
 stage.classList.toggle('shelf',actions.children.length>0);
 const d=actions.children.length?Math.max(0,actions.offsetHeight-96*K):0;stage.style.setProperty('--extra',d+'px')
}
new ResizeObserver(fitShelf).observe(actions);
function openStep(step,opts={}){
 const settle=body.id==='words'&&step==='end'&&!opts.still&&!reduce.matches;
 const previous=settle?[copy,city].map(el=>el.getBoundingClientRect().top):[];
 const current=++episode;document.documentElement.lang=data.lang||'en';document.documentElement.dir=data.lang==='ar'?'rtl':'ltr';steady();
 clearTimeout(delayId);cancelAnimationFrame(frame);if(!['words','end'].includes(step))hush();pinned=!!opts.still;
 body.id=step;stage.className='';stage.style.removeProperty('--extra');copy.className='';copy.innerHTML='';copy.removeAttribute('lang');actions.replaceChildren();$('top').innerHTML='<span></span>';
 city.className=(['words','end'].includes(step)?'lit':step==='show'?'':'dark')+(city.classList.contains('ready')?' ready':'');
 LIFE.stop();if(step!=='show')canvas.hidden=true;
 applyTheme();tile();const to=escapeText(data.to.trim()),from=escapeText(data.from.trim());
 if(step==='who'){
  copy.innerHTML='<div id="skyName" aria-hidden="true"></div><h1>'+tr('title')+'</h1><p class="hint">'+tr('hint')+'</p><p class="count" id="count">'+(opts.count||countdown())+'</p>'+field('to',tr('theirName'),tr('typeName'));
  langPicker();
  btn(actions,tr('next'),()=>{if(many()&&!$('to').value.trim())$('to').value=tr('everyone');sync();if(valid('to',tr('needName')))openStep('why')});
  madeBy()
 }else if(step==='why'){
  $('top').innerHTML='';const back=btn($('top'),tr('back'),()=>{sync();openStep('who')},'back');back.insertAdjacentHTML('afterbegin','<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 3L3 9L9 15M3 9H16"/></svg>');
  copy.innerHTML='<h1>'+tr(many()?'didMany':'did',{n:'<em dir="auto">'+to+'</em>'})+'</h1>'+field('message',tr('message'),tr('messageHint'))+field('from',tr('yourName'),tr('yourNameHint'))+'<p class="note">'+tr('note')+'</p>';
  personaliseButton();audioButton(true);ideas();mixAhead();
  btn(actions,tr('put'),()=>{sync();if(!valid('message',tr('needWords'))||!valid('from',tr('needName')))return;
   for(let i of ['to','from','message'])data[i]=tidy(data[i]);data.date=dateStamp();role='maker';countChoices();openStep('show')})
 }else if(step==='opening'){
  fontsReady();audioButton(true);mixAhead();langPicker();copy.innerHTML='<h1>'+tr('look',{n:'<em dir="auto">'+to+comma(data)+'</em>'})+'</h1><p class="hint">'+tr(many()?'tellMany':'tell',{f:'<bdi>'+from+'</bdi>'})+'</p>';
  btn(actions,tr('lookButton'),()=>{count('looked-up');openStep('show')})
 }else if(step==='show'){
  if(sound)wake();
  audioButton();copy.setAttribute('aria-label',data.to);
  $('sparks').hidden=false;
  Promise.all([fontsReady(),tile()]).then(()=>{
   if(episode!==current)return;
   if(reduce.matches||!runShow(current)){
    // The simple version needs its own canvas, because one canvas cannot switch drawing modes
    if(GLX!==undefined&&!canvas.dataset.flat){const fresh=canvas.cloneNode();fresh.dataset.flat=1;canvas.replaceWith(fresh);canvas=fresh}
    runSky(opts.time,current)
   }
  })
 }else{
  audioButton();stage.classList.add('after');
  if(len(data.message)>90||len(data.to)>14||len(data.from)>14||data.message.split('\n').length>3)stage.classList.add('big');
  if(langOf(data))copy.lang=LANGS[langOf(data)][0];
  copy.innerHTML='<p class="wish">'+wish(data)+comma(data)+'</p><h1 class="salute" dir="auto">'+to+'</h1><p class="message" dir="auto"></p><p class="signature">—&nbsp;<bdi>'+from+'</bdi></p>';
  const p=copy.querySelector('.message');p.textContent=data.message;
  if(step==='end'){
   endActions();
  }else if(!opts.still){
   const words=data.message.split(/(\s+)/).flatMap(w=>joined.test(w)?(window.Intl&&Intl.Segmenter?Array.from(new Intl.Segmenter('ja',{granularity:'word'}).segment(w),x=>x.segment):letters(w)):[w]),beat=Math.min(220,4200/words.length);let ms=0;
   if(!reduce.matches){
    p.textContent='';p.setAttribute('aria-label',data.message);
    const appear=node=>node.animate([{opacity:0},{opacity:1}],{duration:520,delay:ms,fill:'backwards',easing:'ease-out'});
    appear(copy.querySelector('.wish'));ms=260;appear(copy.querySelector('h1'));ms=700;
    words.forEach(w=>{if(!w.trim()){p.append(w);return}let span=document.createElement('span');span.textContent=w;span.setAttribute('aria-hidden','true');p.append(span);appear(span);ms+=joined.test(w)?beat:220});
    ms+=280;appear(copy.querySelector('.signature'))
   }
   delayId=setTimeout(()=>{if(current===episode)openStep('end')},ms+Math.max(3300,len(data.message)*44));
  }
 }
 copy.removeAttribute('aria-label');if(step==='show')copy.setAttribute('aria-label',data.to);
 copy.querySelectorAll('input,textarea').forEach(el=>{
  el.value=data[el.id];const max=el.id==='message'?140:24;
  function update(e){if(e?.isComposing)return;
   if(len(el.value)>max){el.value=letters(el.value).slice(0,max).join('');toast(tr('limit',{n:max}))}
   if(el.id==='message')$('meter').textContent=len(el.value)+' / 140';
   if(el.hasAttribute('aria-invalid'))valid(el.id,tr(el.id==='message'?'needWords':'needName'))
  }
  el.addEventListener('input',update);el.addEventListener('compositionend',update);update();
  el.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&el.id!=='message'){e.preventDefault();actions.firstChild.click()}}
 });
 if(step==='who')forWho();
 LIFE.start(step);fitWords();fontsReady().then(()=>{if(episode===current)fitWords()});
 fitShelf();
 if(!settle)window.scrollTo(0,0);
 if(settle){
  canvas.style.opacity=0;setTimeout(()=>canvas.style.opacity='',900);
  const easing={duration:860,easing:'cubic-bezier(.33,0,.2,1)'};
  const delta=previous[1]-city.getBoundingClientRect().top;
  for(const el of [city,$('props'),$('wall'),$('cinders'),$('sky'),actions,copy]){
   const distance=el===copy?previous[0]-copy.getBoundingClientRect().top:delta;
   el.animate([{transform:'translateY('+distance+'px)'},{transform:'translateY(0px)'}],easing)
  }
  for(const el of actions.children)el.animate([{opacity:0},{opacity:1}],{duration:490,delay:360,fill:'backwards'});
 }
 if(!opts.still){copy.focus({preventScroll:true});copy.style.outline='none'}
}
// While a panel is open the page behind it stays exactly where it was
let heldAt=0;
function showPanel(){
 if(!body.classList.contains('locked')){heldAt=window.scrollY;body.style.top=-heldAt+'px';body.classList.add('locked');LIFE.stop()}
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function dialog(title){modal.className='';modal.replaceChildren();const h=document.createElement('h2');h.id='dialogTitle';h.textContent=title;modal.append(h);showPanel()}
// ---- Sharing. The personal link goes only to the person. Public posts get the plain site address.
const SITE='https://skynames.in/',SITE_NAME='skynames.in';
const MAKER={linkedin:'https://www.linkedin.com/in/shubham0008',support:'https://buymeacoffee.com/shubham_sharma'}; // clear support to hide the tip button
const onPhone=()=>matchMedia('(pointer:coarse)').matches;
const base64=t=>btoa(Array.from(new TextEncoder().encode(t),x=>String.fromCharCode(x)).join('')).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
const unbase64=t=>new TextDecoder().decode(Uint8Array.from(atob(t.replaceAll('-','+').replaceAll('_','/')),ch=>ch.charCodeAt(0)));
// Short on purpose: only the choices that differ from the usual ones travel in the link.
// It starts with 1 and ends with 0, so a chat app never trims a dash or underscore off the end.
const tiny=typeof TINY==='undefined'?null:TINY; // very old browsers use the longer kind of link
function encoded(d){
 const short=tiny&&tiny.pack({...d,...choices(d)});if(short)return short;
 const c=choices(d),opts=Object.entries(allowed).filter(([k,o])=>c[k]!==o[0][0]).map(([k])=>k+'='+c[k]);
 if(c.extras.length)opts.push('extras='+c.extras.join('.'));
 return '1'+base64([d.to,d.from,d.message,d.date,opts.join('&')].join('\n'))+'0'
}
function decoded(f){
 if(f[0]==='2'||f[0]==='3'||f[0]==='5')return tiny&&tiny.unpack(f);
 if(f.startsWith('eyJ'))return JSON.parse(unbase64(f));
 if(!/^1.+0$/.test(f))return null;
 const [to,from,message,date,opts='']=unbase64(f.slice(1,-1)).split('\n'),o=Object.fromEntries(opts.split('&').map(x=>x.split('=')));
 return {to,from,message,date,...o,extras:(o.extras||'').split('.')}
}
const personLink=()=>SITE+'#'+encoded(data);
// Says nothing about who it is for or what it says. From 1 January the year has already turned.
const personText=()=>WORDS[(Date.now()<new Date(2027,0,1)?'before':'after')+(many()?'Many':'')][langOf(data)];
const publicText=()=>tr(role==='recipient'?'publicTheirs':'publicMine');
function openTab(url){window.open(url,'_blank','noopener')}
function whatsapp(text){
 count('share/whatsapp');
 const t=encodeURIComponent(text);
 if(!onPhone()){openTab('https://web.whatsapp.com/send?text='+t);return}
 // Straight into the app. If it is not installed, WhatsApp's own page explains what to do.
 const timer=setTimeout(()=>{if(!document.hidden)location.href='https://wa.me/?text='+t},1600);
 document.addEventListener('visibilitychange',()=>clearTimeout(timer),{once:true});location.href='whatsapp://send?text='+t
}
async function copyText(text,done){
 try{await navigator.clipboard.writeText(text);toast(done)}catch{
  dialog(tr('copyTitle'));const el=document.createElement('input');el.className='field';el.value=text;el.readOnly=true;el.setAttribute('aria-label',tr('yourLink'));modal.append(el);btn(modal,tr('close'),()=>modal.close(),'link');el.select()}
}
const asFile=(h,style)=>picture(h,style).then(c=>new Promise((yes,no)=>c.toBlob(b=>b?yes(new File([b],'happy-new-year-2027.jpg',{type:'image/jpeg'})):no(),'image/jpeg',.93)));
// Computers: put the picture on the clipboard, so it can be pasted into the chat or post
async function asPng(file){const im=await createImageBitmap(file),c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);return new Promise((y,n)=>c.toBlob(b=>b?y(b):n(),'image/png'))}
async function copyPicture(png){try{await navigator.clipboard.write([new ClipboardItem({'image/png':png})]);return true}catch{return false}}
const pasteKeys=/Mac/.test(navigator.platform)?'⌘V':'Ctrl+V';
const linkText=()=>role==='recipient'&&!many()?publicText()+'\n'+SITE:personText()+'\n'+personLink();
function saveFile(file){const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
let storyFile=null,storyPng=null; // made while the end screen settles, so Instagram can open at the first tap
const isApple=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1);
function prepareStory(){storyFile=storyFile||asFile(onPhone()?1920:1350,'sky').then(f=>{asPng(f).then(b=>storyPng=b).catch(()=>{});return f});storyFile.catch(()=>storyFile=null);return storyFile}
async function instagram(file){
 count('share/instagram');tapHint=true;
 if(!file&&!storyFile)prepareStory();
 file=await(file||storyFile);
 // The phone's share menu is the only way a website can give Instagram a picture
 if(onPhone()&&navigator.canShare?.({files:[file]})){
  toast(tr('pickInsta'));
  try{await navigator.share({files:[file],title:''});return}catch(e){if(e.name==='AbortError')return}
 }
 instagramCard(file)
}
// Computers, and browsers inside other apps: show the picture with everything needed next to it
function instagramCard(file){
 dialog(tr('instaTitle'));modal.classList.add('insta');
 const im=document.createElement('img');im.alt=tr('yourPicture');im.src=URL.createObjectURL(file);modal.append(im);
 const how=document.createElement('p'),phone=onPhone();how.textContent=tr(phone?'instaPhone':'instaDesk');modal.append(how);
 btn(modal,tr('save'),()=>{saveFile(file);toast(tr('saved'))});
 if(!phone)btn(modal,tr('copyPicture'),async()=>{const png=storyPng||await asPng(file);toast(await copyPicture(png)?tr('pasted',{k:pasteKeys}):tr('noCopy'))},'secondary');
 btn(modal,tr('openInsta'),()=>{if(!phone)openTab('https://www.instagram.com/');else if(isApple())leaveTo('instagram://story-camera');else location.href='intent://story-camera#Intent;scheme=instagram;package=com.instagram.android;S.browser_fallback_url='+encodeURIComponent('https://www.instagram.com/')+';end'},'secondary');
 btn(modal,tr('close'),()=>modal.close(),'link')
}
function leaveTo(app){const t=setTimeout(()=>{if(!document.hidden)location.href='https://www.instagram.com/'},2200);document.addEventListener('visibilitychange',()=>clearTimeout(t),{once:true});location.href=app}
const facebook=()=>{count('share/facebook');openTab('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(SITE))};
// A note for a whole group is meant to be passed around, so its own link goes into the post
const postX=()=>{count('share/x');openTab('https://x.com/intent/post?text='+encodeURIComponent(many()?personText():publicText())+'&url='+encodeURIComponent(many()?personLink():SITE))};
const ICON={
 Instagram:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".7"/>',
 WhatsApp:'<path d="M4 20l1.3-4A8 8 0 1 1 8.3 19z"/><path d="M9 8.6c0 3.4 3 6.4 6.4 6.4l1-1.7-2.1-1.1-1 .9c-1-.4-1.9-1.3-2.3-2.3l.9-1L10.8 7.7z"/>',
 Facebook:'<path d="M13.300 21v-8h2.900l.5-3.200h-3.400V7.900c0-1 .5-1.800 1.900-1.800h1.600V3.300c-.5-.1-1.400-.2-2.200-.2-2.800 0-4.500 1.600-4.500 4.400v2.300H7.300V13h2.800v8"/>',
 X:'<path d="M4 4l16 16M20 4L4 20"/>',
 'Copy link':'<path d="M10 14a4.500 4.500 0 0 0 6.400 0l3-3A4.500 4.500 0 0 0 13 4.600l-1.200 1.200M14 10a4.500 4.500 0 0 0-6.400 0l-3 3a4.500 4.500 0 0 0 6.400 6.400l1.200-1.200"/>',
 Picture:'<rect x="3.500" y="5" width="17" height="14" rx="3"/><circle cx="8.500" cy="10" r="1.500"/><path d="M4 17l5-4 3.500 2.800L16 12l4.500 4"/>',
 Change:'<path d="M4 20l1-4.500L16 4.500l3.500 3.500-11 11zM13.500 7l3.500 3.500"/>',
 New:'<path d="M12 5v14M5 12h14"/>',
 Save:'<path d="M12 4v11M7 10.500l5 5 5-5M4.500 20h15"/>'
};
const svgIcon=name=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICON[name]+'</svg>';
function quickRow(items){
 const row=document.createElement('div');row.className='quick';
 for(const [name,fn] of items){const b=document.createElement('button');b.type='button';b.innerHTML=svgIcon(name)+'<span>'+(WORDS[name]?tr(name):name)+'</span>';b.dataset.app=name;b.onclick=fn;row.append(b)}
 actions.append(row)
}
function endActions(){
 storyFile=storyPng=null;const mine=episode;setTimeout(()=>{if(episode===mine)prepareStory()},1500);
 const social=[['Instagram',()=>instagram()],['Facebook',facebook],['X',postX]];
 if(role==='recipient'){
  btn(actions,tr('sendBack',{n:data.from}),()=>{count('reply');data={to:data.from,from:many()?'':data.to,message:'',...choices(data),group:'0'};role='maker';openStep('why')});
  quickRow([['WhatsApp',()=>whatsapp(linkText())],...social,['Picture',keep]])
 }else{
  const b=btn(actions,many()?tr('sendMany'):tr('send',{n:data.to}),()=>whatsapp(linkText()));b.insertAdjacentHTML('afterbegin',svgIcon('WhatsApp'));
  quickRow([['Copy link',()=>{count('share/copy link');copyText(personLink(),tr('copied'))}],...social,['Picture',keep]]
  );
  const back=btn($('top'),tr('Change'),()=>openStep('why'),'back');back.insertAdjacentHTML('afterbegin','<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 3L3 9L9 15M3 9H16"/></svg>');$('top').prepend(back);$('top').querySelector(':scope>span')?.remove()
 }
 // Same look and words, ready for the next name. Someone who received one starts with an empty note.
 const again=btn(actions,tr('another'),()=>{count('another');const mine=role==='recipient';const look=choices(data);if(many()&&look.pair==='gang')look.pair='friends';data={...look,to:'',message:mine||many()?'':data.message,from:mine?(many()?'':data.to):data.from,group:'0'};role='maker';openStep('who')},'another');again.insertAdjacentHTML('afterbegin',svgIcon('New'));
 madeBy();
 if(!tapHint&&!reduce.matches)setTimeout(()=>{if(episode===mine&&!tapHint&&!modal.open){tapHint=true;toast(tr('tapSky'))}},2600)
}
function madeBy(){
 const b=btn(actions,tr('madeBy'),()=>{
  dialog(tr('aboutHi'));
  modal.insertAdjacentHTML('beforeend','<p>'+tr('aboutText')+'</p>');
  const link=(text,url,style)=>{const a=document.createElement('a');a.className='btn '+style;a.textContent=text;a.href=url;a.target='_blank';a.rel='noopener';modal.append(a)};
  link(tr('linkedin'),MAKER.linkedin,'primary');if(MAKER.support)link(tr('cookie'),MAKER.support,'secondary');
  btn(modal,tr('close'),()=>modal.close(),'link')
 },'madeby');b.insertAdjacentHTML('beforeend',' <span aria-hidden="true">♥\uFE0E</span>')
}
function recipient(fragment){
 try{if(fragment.length>50000)return null;const x=decoded(fragment);
 for(let k of ['to','from','message'])if(typeof x[k]!=='string'||!x[k].trim()||len(x[k])>(k==='message'?420:72))return null; // browsers count joined letters differently, so leave room
 if(!/^\d{4}-\d\d-\d\d$/.test(x.date)||isNaN(Date.parse(x.date)))return null;
 const d={to:tidy(x.to),from:tidy(x.from),message:tidy(x.message),date:x.date,...choices(x)};
 return d.to&&d.from&&d.message?d:null}catch{return null}
}
function rng(s){let n=11;for(let c of s.normalize('NFC'))n=(Math.imul(n,31)+c.codePointAt(0))>>>0;return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)}
const clamp=t=>Math.max(0,Math.min(1,t)),mix=(x,y,k)=>x+(y-x)*k;
const fonts=key=>getComputedStyle(document.documentElement).getPropertyValue('--'+key).trim();
async function fontsReady(){
 const sample=data.to+data.message+data.from+wish(data)+tr('title');
 const load=Promise.all(['500 32px '+fonts('display'),'700 100px '+fonts('display'),'400 25px '+fonts('body'),'500 20px '+fonts('body')].map(spec=>document.fonts.load(spec,sample))).catch(()=>{});
 // A slow or failed font must never leave the sky empty
 await Promise.race([load,new Promise(done=>setTimeout(done,3000))])
}
// Japanese and Chinese are written without spaces, so a line may break after any letter
const joined=/[\u3040-\u30ff\u3400-\u9fff\uff00-\uffef]/;
const whole=(ctx,text,width)=>text.trim().split(/\s+/).flatMap(word=>joined.test(word)?letters(word):[word]).every(word=>ctx.measureText(word).width<=width);
// Indian scripts and Arabic stay upright. Slanting them distorts the letters.
const slant=()=>'500';
function wrap(ctx,text,width){
 let lines=[];
 for(const paragraph of text.split('\n')){
  let line='';
  for(const word of paragraph.trim().split(/\s+/)){
   const candidate=line?line+' '+word:word;
   if(ctx.measureText(candidate).width<=width){line=candidate;continue}
   if(line)lines.push(line);line='';
   for(let ch of letters(word)){if(line&&ctx.measureText(line+ch).width>width&&!/^[、。，．！？」』）ー〜っゃゅょァィゥェォッャュョ]/.test(ch)){lines.push(line);line=''}line+=ch}
  }
  lines.push(line)
 }
 return lines
}
// Fits words to the sky and reads their shape as points for the sparks to fly to
function layoutText({text,w,h,r,cy,pr,start,max,tall:most,limit,step}){
 const temp=document.createElement('canvas');temp.width=w;temp.height=Math.ceil(h);
 const f=temp.getContext('2d',{willReadFrequently:true}),cx=w/2;f.textAlign='center';f.textBaseline='middle';
 let sz=Math.min(max,start),rows,space;
 do{
  f.font='700 '+sz+'px '+fonts('display');rows=wrap(f,text,w*.83);space=sz*1.38;
  if(rows.length*space<most&&(rows.length===1||sz<66)&&(sz<26||whole(f,text,w*.83)))break;sz-=sz>30?2:1
 }while(sz>14);
 const positions=rows.map((s,i)=>[s,cx,cy+(i-(rows.length-1)/2)*space]);
 f.fillStyle='white';positions.forEach(pt=>f.fillText(...pt));
 const bitmap=f.getImageData(0,0,w,Math.ceil(h)).data,nodes=[],stride=step||(sz<60?2:sz>170?4:3);
 for(let y=4;y<limit;y+=stride)for(let x=4;x<w;x+=stride)if(bitmap[(Math.floor(y)*w+Math.floor(x))*4+3]>86)
  nodes.push({x:x+r()*1.65-1,y:y+r()*1.7-1,rad:(.62+r()*(stride>2?1.25:.84))*(stride>3?1.25:1),col:Math.floor(r()*4),t:r()});
 const pad=46,left=Math.max(0,Math.floor(nodes.reduce((a,p)=>Math.min(a,p.x),cx)-pad)),top=Math.max(0,Math.floor(nodes.reduce((a,p)=>Math.min(a,p.y),cy)-pad));
 const wide=Math.min(w,Math.ceil(nodes.reduce((a,p)=>Math.max(a,p.x),cx)+pad))-left,tall=Math.min(Math.ceil(h),Math.ceil(nodes.reduce((a,p)=>Math.max(a,p.y),cy)+pad))-top;
 const halo=document.createElement('canvas');halo.width=wide*pr;halo.height=tall*pr;
 const g=halo.getContext('2d');g.scale(pr,pr);g.translate(-left,-top);g.font=f.font;g.textAlign='center';g.textBaseline='middle';g.fillStyle=g.shadowColor=theme(data).palette[0];g.shadowBlur=20*pr;positions.forEach(pt=>g.fillText(...pt));
 return {positions,font:f.font,nodes,halo,left,top,wide,tall,cy,size:sz}
}
function layoutName(w,h,r,cy,pr=Math.min(2,devicePixelRatio||1),open){const room=open?h*.9:h-310*K;return layoutText({text:data.to,w,h,r,cy:cy??room*.47,pr,start:w*.31,max:270,tall:Math.min(380,room*.6),limit:open?h-10:h-302*K})}
function layoutWish(w,h,r,name,pr=Math.min(2,devicePixelRatio||1),open){const start=Math.min(w*.105,name.size*.62,74),cy=name.top+name.tall-46+start*.95;return layoutText({text:wish(data),w,h,r,cy,pr,start,max:74,tall:start*1.6,limit:open?h-10:h-250*K,step:start<54?1.6:2})}
function runSky(fixed,token){
 const w=stage.clientWidth,h=stage.clientHeight,cx=w/2,cy=(h-310*K)*.47,pr=Math.min(2,devicePixelRatio||1),r=rng(data.to);
 canvas.width=w*pr;canvas.height=h*pr;const c=canvas.getContext('2d'),ctx=c;c.scale(pr,pr);
 r(); // Reserve the name colour draw so the same name keeps its particle positions.
 const palette=theme(data).palette;
 const sprites=palette.map(col=>{let t=document.createElement('canvas');t.width=t.height=60;let g=t.getContext('2d'),fill=g.createRadialGradient(30,30,0,30,30,30);[ [0,'ff'],[.15,'85'],[.4,'33'],[1,'00'] ].forEach(([n,a])=>fill.addColorStop(n,col+a));g.fillStyle=fill;g.fillRect(0,0,60,60);return t});
 const stamp=(col,core)=>{let t=document.createElement('canvas');t.width=t.height=16;let g=t.getContext('2d');g.fillStyle=col;g.beginPath();g.arc(8,8,8,0,Math.PI*2);g.fill();if(core){g.fillStyle='#fff9ea';g.beginPath();g.arc(8,8,3.84,0,Math.PI*2);g.fill()}return t};
 const plain=palette.map(col=>stamp(col)),cored=palette.map(col=>stamp(col,true));
 function spark(x,y,size,idx,alpha=1,glow=1,c=ctx){
  if(alpha<=0||x<-10||x>w+10)return;
  c.globalAlpha=clamp(alpha);
  if(glow){let d=size*6.8*glow;c.drawImage(sprites[idx],x-d,y-d,2*d,2*d)}
  c.drawImage((size>1.22?cored:plain)[idx],x-size,y-size,size*2,size*2)
 }
 const {positions,font,nodes,halo,left,top,wide,tall}=layoutName(w,h,r,cy,pr);c.textAlign='center';c.textBaseline='middle';c.font=font;
 const under=top+tall-46,greet=(alpha,size=Math.min(w*.09,50))=>{c.save();c.globalCompositeOperation='source-over';c.globalAlpha=alpha;c.shadowColor='#ffb347';c.shadowBlur=14;c.fillStyle='#fff3da';c.font='600 '+size+'px '+fonts('display');c.fillText(wish(data),w/2,under+size);c.restore()};
 const layer=paint=>{const t=document.createElement('canvas');t.width=wide*pr;t.height=tall*pr;const g=t.getContext('2d');g.scale(pr,pr);g.translate(-left,-top);paint(g);return t};
 const twinkle=Array.from({length:8},(_,i)=>layer(g=>{g.globalCompositeOperation='lighter';for(const p of nodes)if(Math.floor(p.t*8)===i)spark(p.x,p.y,p.rad,p.col,1,p.t<.14?1:0,g)}));
 const rays=Array.from({length:61},(_,i)=>{let a=(i+r())*Math.PI*2/61,d=(.54+.52*r())*Math.min(275,w*.54,cy*.82);return {dx:Math.cos(a)*d,dy:Math.sin(a)*d,col:Math.floor(r()*4),offset:r()*.24,seed:r()}});
 const lamps=cityLamps.map(p=>({x:p.x,y:h+p.y})).filter(p=>p.x>1&&p.x<w&&p.y<h-113*K).sort((p,q)=>p.y-q.y);
 lamps.forEach((p,i)=>{p.arrive=5180+1100*i/lamps.length+r()*210;p.start=4050+r()*550;p.origin=nodes[Math.floor(r()*nodes.length)]||{x:cx,y:cy};p.curve=(r()-.5)*100});
 let started=performance.now(),lit=false,burst=false;
 const calm=reduce.matches&&!pinned&&fixed===undefined;
 function draw(time){
  if(episode!==token)return;
  const t=fixed??(time-started);c.clearRect(0,0,w,h);c.globalCompositeOperation='source-over';
  if(calm){
   c.fillStyle=theme(data).accent;positions.forEach(pt=>c.fillText(...pt));greet(1);
   if(t>2300)city.className='lit ready'
  }else{
   if(!burst&&t>100){showBegan=performance.now()-SHOW.burst*1000;playShow(SHOW.burst);burst=true}
   const fade=clamp(1-(t-4050)/550);
   if(t<4550){
    c.globalAlpha=clamp((t-670)/380)*.72*fade;c.drawImage(halo,left,top,wide,tall);
    if(t>1300)greet(clamp((t-1300)/600)*fade);
    c.globalCompositeOperation='lighter';
    for(const a of rays){
     let k=clamp((t-a.offset*650)/1140),decay=clamp((4050-t)/1800);
     const pos=1-Math.pow(1-k,2.8);
     for(let j=0;j<19;j++){
      let q=pos*(1-j*.023),x=cx+a.dx*q+Math.sin(j*4.4+a.seed*9)*j*.27,y=cy+a.dy*q+q*q*(24+t*.009)+Math.cos(j*7+a.seed)*j*.34;
      let alpha=(1-j/19)*clamp(t/220)*(.42+.55*decay)*fade*(.65+.32*Math.cos(j*7+a.seed));
      spark(x,y,j===0?1.65:1.02-j*.028,a.col,alpha,j<3?1:.23)
     }
    }
    if(t>1060)twinkle.forEach((im,i)=>{c.globalAlpha=(.76+.12*Math.sin(t/340+(i+.5)*1.75))*fade;c.drawImage(im,left,top,wide,tall)});
    else for(let p of nodes){
     let k=1-Math.pow(1-clamp((t-p.t*220)/830),3),x=mix(cx,p.x,k),y=mix(cy,p.y,k)-35*Math.sin(Math.PI*k)*p.t;
     spark(x,y,p.rad,p.col,clamp(t/550)*(.76+.12*Math.sin(t/340+p.t*14))*fade,p.t<.14?1:0)
    }
   }
   if(t>=4050){
    if(!lit&&t>=5240){city.className='lit ready';lit=true}
    c.globalCompositeOperation='lighter';
    for(const p of lamps){
     if(t<p.start)continue;
     let k=clamp((t-p.start)/(p.arrive-p.start)),tail=clamp((p.arrive+240-t)/240);
     if(t>=p.arrive&&!p.done)p.done=true
     if(!tail||Math.abs(p.x-cx)<66*K&&p.y>h-202*K)continue;
     for(let j=0;j<12;j++){
      let q=Math.max(0,k-.012*j),x=mix(p.origin.x,p.x,q)+Math.sin(q*Math.PI)*p.curve,y=mix(p.origin.y,p.y,q*q);
      spark(x,y,j===0?1.82:1-j*.047,j%3?2:p.origin.col??2,tail*(1-j/12),j===0?1:.36)
     }
     if(k===1)spark(p.x,p.y,3.1,2,tail,1.8)
    }
   }
  }
  if(fixed!==undefined)return;
  if(t>(calm?3200:6830)){openStep('words');return}
  frame=requestAnimationFrame(draw)
 }
 draw(started)
}
reduce.addEventListener('change',()=>{if(!reduce.matches)return;if(body.id==='show')openStep('words');else document.getAnimations().forEach(a=>a.finish())});
// Phone keyboard: the button rides on top of it, and the box being typed in stays in view with the sky above it
const view=window.visualViewport;let typing=false;
function keyboard(){
 if(!view||view.scale>1.05)return;
 const high=document.documentElement.clientHeight,gap=Math.round(Math.max(0,high-view.height-view.offsetTop)),el=document.activeElement;
 const open=high-view.height>120&&!modal.open&&['INPUT','TEXTAREA'].includes(el?.tagName);
 body.classList.toggle('typing',open);body.classList.toggle('tight',open&&view.height<440);
 actions.style.transform=open?'translateY(-'+gap+'px)':'';body.style.paddingBottom=open?(high-view.height)+'px':'';
 if(open!==typing){typing=open;fitWords();fitShelf();if(body.id==='who')LIFE.start('who')}
 if(open)requestAnimationFrame(()=>keepInView(el))
}
function keepInView(el){
 const r=el.getBoundingClientRect(),low=view.offsetTop+view.height-actions.offsetHeight-15*K-12,top=view.offsetTop+(body.id==='who'?8:40);
 if(r.bottom>low)window.scrollBy(0,Math.min(r.bottom-low,Math.max(0,r.top-top)));else if(r.top<top)window.scrollBy(0,r.top-top)
}
if(view){view.addEventListener('resize',keyboard);document.addEventListener('focusin',()=>setTimeout(keyboard,60));document.addEventListener('focusout',()=>setTimeout(keyboard,60))}
let lastWidth=innerWidth;
window.addEventListener('resize',()=>{if(innerWidth===lastWidth&&matchMedia('(pointer:coarse)').matches)return;lastWidth=innerWidth;fitHeight();fitWords();fitShelf();if(body.id==='show')openStep('words');else tile()});
// Tap the sky, get a firework
let tapHint=false;
stage.addEventListener('pointerdown',e=>{
 if(!['who','opening','words','end'].includes(body.id)||e.target.closest('button,a,input,textarea,label,#actions'))return;
 const s=stage.getBoundingClientRect(),y=e.clientY-s.top;if(y>s.height-parseFloat(stage.style.getPropertyValue('--extra')||0)-150*K)return;
 if(LIFE.tap(e.clientX-s.left,y)){tapHint=true;if(sound&&wake())pop((e.clientX-s.left)/s.width*2-1)}
});
function pop(x){
 const n=1+Math.floor(Math.random()*3),b=trackOf('pop'+n,[{kind:'shell',t:.02,k:[.62,.7,.55][n-1]},{kind:'crack',t:.02+n*.05,k:.35}],1.7),s=ac.createBufferSource();s.buffer=b;s.playbackRate.value=.9+Math.random()*.25;
 if(ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,x*.6));s.connect(p).connect(ac.destination)}else s.connect(ac.destination);s.start()
}
// The moving sky is drawn for one exact size. Whenever the page changes size, draw it again.
let redraw;
new ResizeObserver(()=>{
 const [w,h]=LIFE.size;if(!w||body.id==='show'||(w===stage.clientWidth&&h===stage.clientHeight))return;
 LIFE.stop();canvas.hidden=true;clearTimeout(redraw);redraw=setTimeout(()=>{if(body.id!=='show')LIFE.start(body.id)},140)
}).observe(stage);
// Only these fixed choices can be resolved from a shared URL.
const pairs=[['friends','Girl and boy'],...['boys','girls','gang','lads','ladies','love'].map(k=>[k,PEOPLE.names(k)]),['family','Parent and child'],['parents',PEOPLE.names('parents')],['couple','Older couple'],['solo',PEOPLE.names('solo')]];
const sparks=[
 ['auto','By name',null,'#ffce80'],
 ['gold','Gold',[2,1,2,5],'#ffd683'],
 ['coral','Coral',[0,1,0,5],'#ffac97'],
 ['blue','Blue',[4,4,4,5],'#9ed5ff'],
 ['green','Green',[3,3,3,5],'#a9ebbc']
];
const styles=[['simple','Simple'],['classic','Classic']];
const cities=[['home','Any town'],...Object.entries(CITY.list).map(([k,v])=>[k,v.name])];
const allowed={lang:LANGS,group:[['0'],['1']],city:cities,pair:pairs,colour:sparks,letter:styles};
function choices(obj){
 const result={};
 for(const [key,options] of Object.entries(allowed)){
  result[key]=options.find(row=>row[0]===obj?.[key])?.[0]??options[0][0];
 }
 const extras=PROPS.clean(obj?.extras);if(extras.length)result.extras=extras;else result.extras=[];
 return result
}
function theme(d){
 const chosen=choices(d),[,label,ids,accent]=sparks.find(a=>a[0]===chosen.colour);
 const tone=Math.floor(rng(d.to.trim())()*5);
 const palette=(ids||[tone,(tone+1)%5,2,5]).map(i=>colorSet[i]);
 return {...chosen,label,accent,palette}
}
function sideTown(d){const city=choices(d).city;return city==='home'?ART.repeat:CITY.tile(city,true)}
function customTown(d){
 const {pair:key,city}=choices(d),base=city==='home'?ART.town:CITY.tile(city);
 if(key==='friends')return base;
 if(PEOPLE.has(key))return base.replace(/<g [^>]*class="pair"[^>]*>.*?<\/g>/s,PEOPLE.place(key));
 const body=ART[key].slice(ART[key].indexOf('>')+1,-6);
 const x=key==='family'?207:192;
 return base.replace(/<g [^>]*class="pair"[^>]*>.*?<\/g>/s,
  '<g class="pair" transform="translate('+x+' 732) scale(1.14)">'+body+'</g>')
}
function customEmbers(d){
 const t=theme(d);
 if(t.colour==='auto'||t.colour==='gold')return ART.embers;
 return ART.embers.replace(/#ff(9e23|9246|955b|b547|bf58|c967|d466|dd8a|da8c)/g,hex=>
  ['#ffda8c','#ffdd8a','#ffc967','#ffd466'].includes(hex)?t.accent:t.palette[0])
}
function applyTheme(){
 const t=theme(data);
 $('props').innerHTML=PROPS.town(data);$('moon').innerHTML=PROPS.moon(data);
 stage.style.setProperty('--name',t.accent);
 $('cinders').style.backgroundImage='url("'+uri(customEmbers(data))+'")'
}
function personaliseButton(){
 const button=document.createElement('button');
 button.id='personalise';button.type='button';button.setAttribute('aria-haspopup','dialog');
 button.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10 2C11 9 12 10 19 11C12 12 11 13 10 21C9 13 8 12 1 11C8 10 9 9 10 2M19 1Q19.5 4.5 23 5Q19.5 5.5 19 9Q18.5 5.5 15 5Q18.5 4.5 19 1M19 15Q19.5 18.5 23 19Q19.5 19.5 19 23Q18.5 19.5 15 19Q18.5 18.5 19 15"/></svg><span>'+tr('extras')+'</span><span id="colourDots" aria-hidden="true"></span><svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true"><path d="M5 3L11 9L5 15" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 button.onclick=openPersonalise;copy.querySelector('.note').before(button);updateSwatch()
}
function updateSwatch(){
 const t=theme(data);
 $('colourDots').innerHTML=[t.palette[0],t.colour==='auto'?t.palette[1]:t.accent,t.palette[3]].map(c=>'<i style="background:'+c+'"></i>').join('');
 $('personalise').setAttribute('aria-label',tr('extras')+': '+nameOf('city',t.city)+', '+nameOf('pair',t.pair)+', '+nameOf('colour',t.colour))
}
function openPersonalise(){
 sync();
 const draft={...data,...choices(data)};
 const pane=document.createElement('div');pane.className='editor';
 pane.innerHTML='<div class="editTitle"><h2 id="dialogTitle">'+tr('panel')+'</h2><button type="button" aria-label="'+tr('cancel')+'" class="cancel"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 5L17 17M17 5L5 17"/></svg></button></div>'+
 '<div id="mini" aria-hidden="true"><div id="miniStars"></div><img id="miniLeft" class="sideTile" alt=""><img id="miniRight" class="sideTile" alt=""><img id="miniTown" alt=""><div id="miniProps"></div><div id="miniMoon"></div><img id="miniFire" alt=""><div id="miniText"><div id="miniName" dir="auto"></div><div id="miniMessage" dir="auto"></div></div></div>';
 modal.className='editing';modal.replaceChildren(pane);
 pane.querySelector('.cancel').onclick=()=>modal.close();
 $('miniStars').style.backgroundImage='url("'+uri(ART.stars)+'")';
  $('miniName').textContent=draft.to;
 $('miniMessage').textContent=draft.message.trim()||tr('sample');
 function group(key,title,options,render){
  const field=document.createElement('fieldset');field.className=key+'Options';
  field.innerHTML='<legend>'+title+'</legend><div>'+options.map(row=>{
   const [value]=row,label=nameOf(key,value);
   return '<label><input type="radio" name="'+key+'" value="'+value+'" '+(draft[key]===value?'checked':'')+'><span class="choice">'+render(row)+'<span>'+label+'</span></span></label>'
  }).join('')+'</div>';
  field.onchange=e=>{draft[key]=e.target.value;refresh()};pane.append(field)
 }
 const far=!(langIndex(data)>5)&&/Kolkata|Calcutta|Colombo|Dhaka|Kathmandu|Karachi/.test(Intl.DateTimeFormat().resolvedOptions().timeZone||'')||(langIndex(data)>0&&langIndex(data)<6);
 group('city',tr('city'),far?cities:[cities[0],...cities.slice(7),...cities.slice(1,7)],([key])=>'<span class="cityThumb"><img alt="" data-city="'+key+'"></span>');
 // Small views of each city, drawn one at a time so the panel opens at once
 (async()=>{for(const im of pane.querySelectorAll('[data-city]')){if(!pane.isConnected)return;im.src=uri(customTown({...draft,city:im.dataset.city}));await im.decode().catch(()=>{});await new Promise(q=>setTimeout(q,16))}})();
 requestAnimationFrame(()=>{for(const row of pane.querySelectorAll('.cityOptions>div,.pairOptions>div')){const on=row.querySelector('input:checked').parentElement;row.scrollLeft=on.offsetLeft-row.clientWidth/2+on.offsetWidth/2}});
 extrasGroup();
 function extrasGroup(){
  const f=document.createElement('fieldset');f.className='extraOptions';
  f.innerHTML='<legend>'+tr('silly')+' <small>'+tr('upTo',{n:PROPS.MAX})+'</small></legend><div>'+Object.entries(PROPS.list).map(([k,p])=>'<label><input type="checkbox" name="extra" value="'+k+'"'+(draft.extras.includes(k)?' checked':'')+'><span class="choice"><span class="extraThumb">'+PROPS.thumb(k)+'</span><span>'+nameOf('extras',k)+'</span></span></label>').join('')+'</div>';
  f.onchange=e=>{const on=[...f.querySelectorAll('input:checked')].map(x=>x.value);if(on.length>PROPS.MAX){e.target.checked=false;toast(tr('maxExtras'));return}draft.extras=on;refresh()};pane.append(f)
 }
 group('pair',tr('terrace'),pairs,([key])=>'<span class="pairThumb"><img alt="" src="'+uri(PEOPLE.has(key)?PEOPLE.thumb(key):ART[key])+'"></span>');
 group('colour',tr('spark'),sparks,([key])=>{
  const t=theme({...draft,colour:key});
  const fill=key==='auto'?'conic-gradient(from 35deg,#ffce60,#ff9b46,#ff5c48,#62b0ff,#7ee28c,#ffce60)':t.palette[0];
  return '<i style="background:'+fill+'"></i>'
 });
 const done=btn(pane,tr('done'),()=>{
  Object.assign(data,choices(draft));applyTheme();tile();updateSwatch();modal.close()
 });
 done.classList.add('done');
 function refresh(){
  const t=theme(draft),box=$('mini'),name=$('miniName');
  box.style.setProperty('--accent',t.accent);
  $('miniTown').src=uri(customTown(draft));$('miniProps').innerHTML=PROPS.town(draft);$('miniMoon').innerHTML=PROPS.moon(draft);$('miniLeft').src=$('miniRight').src=uri(sideTown(draft));$('miniFire').src=uri(customEmbers(draft));
  let size=33;name.style.whiteSpace='nowrap';name.style.fontSize=size+'px';
  while(size>16&&name.scrollWidth>name.clientWidth)name.style.fontSize=(--size)+'px';
  const wrap=name.scrollWidth>name.clientWidth;
  box.classList.toggle('wide',wrap);
  if(wrap)name.style.whiteSpace='normal';
 }
 showPanel();refresh();
 document.fonts.ready.then(()=>{if(pane.isConnected&&modal.open)refresh()})
}

const TABS=['Friend','Trending','Funny','Family','Work','Love','Group'];let lineTab='Friend';
function ideas(){
 const box=document.createElement('div'),area=$('message');box.className='ideas';
 box.innerHTML='<p class="ideasTitle" id="ideasTitle">'+tr('tapLine')+'</p><div class="tabs" role="group" aria-label="'+tr('whoFor')+'"></div><div class="cards" role="group" aria-labelledby="ideasTitle"></div>';
 const tabs=box.children[1],cards=box.children[2],lang=LANGS[langIndex(data)][0],order=many()?['Group',...TABS.slice(1,6),'Friend'].filter((x,i,all)=>x!=='Group'||!i):TABS,tabsHere=order.filter(name=>BOOK.some(x=>x[0]===lang&&x[1]===name));let own='';if(!tabsHere.includes(lineTab))lineTab=tabsHere[0];if(many()&&lineTab==='Friend')lineTab='Group';else if(!many()&&lineTab==='Group')lineTab='Friend';
 const mark=()=>{for(const b of cards.children)b.setAttribute('aria-pressed',b.textContent===area.value)};
 function fill(){
  tabs.replaceChildren(...tabsHere.map(name=>{const b=document.createElement('button');b.type='button';b.textContent=tr(name);b.setAttribute('aria-pressed',name===lineTab);b.onclick=()=>{lineTab=name;fill();cards.scrollLeft=0};return b}));
  cards.replaceChildren(...BOOK.filter(x=>x[0]===lang&&x[1]===lineTab).map(x=>x[2]).map(line=>{const b=document.createElement('button');b.type='button';b.textContent=line;b.onclick=()=>{
   const known=BOOK.some(x=>x[2]===area.value);
   if(area.value===line)area.value=own;else{if(!known)own=area.value.trim();area.value=line;if(own)toast(tr('wordsBack'))}
   area.dispatchEvent(new Event('input'));mark()};return b}));mark()
 }
 fill();area.addEventListener('input',mark);area.closest('.entry').before(box)
}
// The picture people post. "Fireworks" shows the name and the wish, never the private words.
const dots={};
function dotOf(col){
 if(dots[col])return dots[col];
 const t=document.createElement('canvas');t.width=t.height=48;const g=t.getContext('2d'),f=g.createRadialGradient(24,24,0,24,24,24);
 [[0,'#fffaf0'],[.13,'#fff6e2'],[.24,col],[.42,col+'66'],[1,col+'00']].forEach(([k,v])=>f.addColorStop(k,v));g.fillStyle=f;g.fillRect(0,0,48,48);return dots[col]=t
}
function paintShell(c,x,y,rad,T,count,tails,cols,r,size,floor){
 for(let i=0;i<count;i++){
  const z=1-2*(i+.5)/count,a=i*2.39996+r()*.3,f=Math.sqrt(1-z*z),v=rad*(.93+r()*.14),im=dotOf(cols[i%cols.length]);
  for(let j=0;j<tails;j++){
   const u=Math.pow(j/tails,1.3),q=T-u*.6;if(q<=0)break;
   const e=1-Math.exp(-2.7*q),px=x+Math.sin(a)*f*v*e,py=y+z*v*e+30*(q-(1-Math.exp(-1.6*q))/1.6),s=size*(j?.62-.34*u:1);
   const fade=Math.max(0,Math.min(1,(floor-py)/60));if(!fade)continue;
   c.globalAlpha=fade*Math.pow(1-u,1.2)*(j?.75:1);c.drawImage(im,px-s,py-s,2*s,2*s)
  }
 }
 c.globalAlpha=1
}
// The same brick wall and lights as on the page
async function wallPicture(c,top,W,H){
 const css=getComputedStyle(document.documentElement),get=async(name,w,h)=>{const im=new Image();im.src=css.getPropertyValue(name).trim().slice(5,-2).replace("width='"+w+"' height='"+h+"'","width='"+w*3+"' height='"+h*3+"' viewBox='0 0 "+w+' '+h+"'");await im.decode();return im};
 const [brick,wire,glow]=await Promise.all([get('--bricks',138,56),get('--wire',260,44),get('--glow',260,44)]);
 c.save();c.beginPath();c.rect(0,top,W,H-top);c.clip();
 for(let y=top+6;y<H;y+=56)for(let x=W/2-69-138*2;x<W;x+=138)c.drawImage(brick,x,y,138,56);
 const shade=c.createLinearGradient(0,top,0,H);shade.addColorStop(0,'rgba(12,23,38,0)');shade.addColorStop(1,'rgba(12,23,38,.8)');c.fillStyle=shade;c.fillRect(0,top,W,H-top);
 c.fillStyle='#1e2d43';c.fillRect(0,top,W,6);c.fillStyle='#80583f';c.fillRect(0,top,W,1.2);
 for(const im of [wire,glow])for(let x=W/2-80.6-161*2;x<W;x+=161)c.drawImage(im,x,top+3,161.2,27.3);
 c.restore()
}
async function picture(height,style='sky'){
 await fontsReady();
 const board=document.createElement('canvas');board.width=1080;board.height=height;
 const c=board.getContext('2d');c.direction=LANGS[langOf(data)][0]==='ar'?'rtl':'ltr';const W=360,H=height/3,story=H>500,t=theme(data),r=rng(data.to);c.scale(3,3);
 const paint=c.createLinearGradient(0,0,0,H);
 [[0,'#040c19'],[.38,'#0b213c'],[.59,'#183653'],[.75,'#775153'],[.87,'#ba7153'],[1,'#040c15']].forEach(([p,k])=>paint.addColorStop(p,k));c.fillStyle=paint;c.fillRect(0,0,W,H);
 async function paintSVG(svg,x,y,w,h){const im=new Image();im.src=uri(svg.replace(/width="(\d+)" height="(\d+)"/,(_,a,b)=>'width="'+a*4+'" height="'+b*4+'"'));await im.decode();c.drawImage(im,x,y,w,h)}
 await paintSVG(ART.stars,0,0,W,H*.8);
 const long=len(data.message)>96||len(data.to)>14||len(data.from)>14,scale=story?.92:style==='words'&&long?.51:.66,y=H-324*scale+48*scale,span=390*scale,tight=style==='words'&&long&&choices(data).extras.includes('moon'),head=tight?(story?26:44):0;
 if(style==='sky'){
  const cy=story?205:118,floor=y+150*scale,glow=c.createRadialGradient(W/2,cy,0,W/2,cy,W*.75);
  glow.addColorStop(0,'rgba(255,120,90,.2)');glow.addColorStop(1,'rgba(255,120,50,0)');c.fillStyle=glow;c.fillRect(0,0,W,H);
  c.globalCompositeOperation='lighter';
  const [a,b,,d]=t.palette,k=story?1:.74;
  paintShell(c,W/2,cy,225*k,1.02,150,26,['#ffce60','#ffce60',b,'#ffce60'],r,4.6*k+.6,floor);
  paintShell(c,W*.13,story?92:44,86*k,.5,80,16,[a,d],r,4*k+.6,floor);paintShell(c,W*.88,story?84:40,92*k,.62,80,16,[b,'#ffce60'],r,4*k+.6,floor);
  if(story)paintShell(c,W*.9,340,62,.42,60,12,[t.colour==='auto'?'#62b0ff':a,d],r,3.6,floor);
  c.globalCompositeOperation='source-over'
 }
 for(const [svg,x] of [[sideTown(data),(W-span)/2-span],[sideTown(data),(W+span)/2],[customTown(data),(W-span)/2]])await paintSVG(svg,x,y,span,324*scale);
 if(choices(data).extras.length){await paintSVG(PROPS.town(data),(W-span)/2,y-80*scale,span,404*scale);const m=PROPS.moon(data);if(m)await paintSVG(m,14,story?(tight?44:64):tight?10:16,tight?40:story?58:46,tight?40:story?58:46)}
 c.globalAlpha=style==='sky'?.4:.78;await paintSVG(customEmbers(data),(W-span)/2,y-170*scale,span,300*scale);c.globalAlpha=1;
 const top=y+213*scale;c.fillStyle='#0c1726';c.fillRect(0,top,W,H-top);await wallPicture(c,top,W,H);c.textAlign='center';c.textBaseline='middle';
 const foot=text=>{let z=story?12.5:11;const set=()=>c.font='500 '+z+'px '+fonts('body');set();while(c.measureText(text).width>W*.92){z-=.25;set()}c.fillStyle='#f7efe0';c.globalAlpha=.86;c.fillText(text,W/2,H-(story?21:9));c.globalAlpha=1};
 if(style==='sky'){
  const cy=story?205:118,n=layoutText({text:data.to,w:W,h:H,r,cy,pr:3,start:W*.31,max:120,tall:story?170:104,limit:H,step:2});
  // a soft shade behind the letters keeps them easy to read over the sparks
  c.save();c.shadowColor='#040c19';c.shadowBlur=66;c.font=n.font;c.fillStyle='#0a1a30';for(let i=0;i<3;i++)n.positions.forEach(p=>c.fillText(...p));c.restore();
  c.drawImage(n.halo,n.left,n.top,n.wide,n.tall);
  c.globalCompositeOperation='lighter';for(const p of n.nodes){const s=1.25+p.rad;c.globalAlpha=.5+.45*p.t;c.drawImage(dotOf(p.t<.12?'#fff6e2':t.palette[p.col%3]),p.x-s,p.y-s,2*s,2*s)}c.globalAlpha=1;c.globalCompositeOperation='source-over';
  const line=wish(data)+' 2027',under=n.top+n.tall-46;let z=story?31:23;const set=()=>c.font=slant(line)+' '+z+'px '+fonts('display');set();while(c.measureText(line).width>W*.86){z-=.5;set()}
  c.shadowColor='#040c19';c.shadowBlur=24;c.fillStyle='#fff3da';c.fillText(line,W/2,under+z*1.02);c.fillText(line,W/2,under+z*1.02);
  let q=story?17:14;const by=(langOf(data)?'— ':'from ')+data.from,setBy=()=>c.font='500 '+q+'px '+fonts('body');setBy();while(c.measureText(by).width>W*.8){q-=.5;setBy()}
  c.fillStyle='#ffdc9b';c.fillText(by,W/2,under+z*1.02+z*.62+q);c.shadowBlur=0;foot(SITE_NAME)
 }else{
  let size=story?23:20,lines,total;const msg=data.message.replace(/\s+/g,' '),first=wish(data)+comma(data);
  const date=new Date(data.date+'T12:00:00Z').toLocaleDateString(langOf(data)?({pt:'pt-BR',ar:'ar-EG-u-nu-latn'}[LANGS[langOf(data)][0]]||LANGS[langOf(data)][0]+(langOf(data)<6?'-IN-u-nu-latn':'')):'en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
  do{
   lines=[];total=0;
   for(const [text,style,ratio,family,col,gap] of [[first,slant(first),1.02,'display','#fff3da',0],[data.to,slant(data.to),1.8,'display',t.accent,0],[msg,'400',1,'body','#f7efe0',.5],['— '+data.from,'500',.87,'body','#ffdc9b',.65]]){
    let sz=size*ratio;const set=()=>c.font=style+' '+sz+'px '+fonts(family);set();while(sz>9&&!whole(c,text,308)){sz-=.5;set()}
    total+=size*gap;for(const l of wrap(c,text,308)){lines.push([l,c.font,col,total+sz*.72]);total+=sz*1.44}
   }
   if(total<y-(story?70:14)-head||size<8)break;size-=.5
  }while(true);
  const pad=tight?Math.max(story?90:54,(y+head-total)/2+(story?26:0)):(y-total)/2+(story?26:0);for(const [text,spec,col,dy] of lines){c.font=spec;c.fillStyle=col;c.fillText(text,W/2,pad+dy)}
  foot(date+'  ·  '+SITE_NAME)
 }
 return board
}
const APPS=['Instagram','WhatsApp','Facebook','X','Save'];ICON.More='<path d="M12 15V4M8 7.500L12 3.500l4 4M6 11.500H5V20h14v-8.500h-1"/>';
function keep(){
 count('share/picture');
 modal.className='editing sharing';
 const phone=matchMedia('(pointer:coarse)').matches&&!!navigator.canShare,pick={style:'sky',size:1920};
 const pane=document.createElement('div');pane.className='editor';
 pane.innerHTML='<div class="editTitle"><h2 id="dialogTitle">'+tr('shareTitle')+'</h2><button type="button" aria-label="'+tr('close')+'" class="cancel"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 5L17 17M17 5L5 17"/></svg></button></div><div class="shot"><img id="shot" alt="'+tr('yourPicture')+'"></div>';
 modal.replaceChildren(pane);pane.querySelector('.cancel').onclick=()=>modal.close();
 const row=document.createElement('div');row.className='shotOptions';pane.append(row);
 for(const [key,title,options] of [['style',tr('shows'),[['sky',tr('fireworks')],['words',tr('words')]]],['size',tr('size'),[[1920,tr('story')],[1350,tr('post')]]]]){
  const f=document.createElement('fieldset');f.innerHTML='<legend>'+title+'</legend><div>'+options.map(([v,l])=>'<label><input type="radio" name="shot-'+key+'" value="'+v+'"'+(pick[key]===v?' checked':'')+'><span class="choice">'+l+'</span></label>').join('')+'</div>';
  f.onchange=e=>{pick[key]=key==='size'?+e.target.value:e.target.value;draw()};row.append(f)
 }
 const apps=document.createElement('div');apps.className='apps';
 for(const name of phone?[...APPS,'More']:APPS){const b=document.createElement('button');b.type='button';b.innerHTML=svgIcon(name)+'<span>'+(WORDS[name]?tr(name):name)+'</span>';b.onclick=()=>send(name);apps.append(b)}
 pane.append(apps);
 const tip=document.createElement('p');tip.className='tip';tip.textContent=tr(phone?'tipPhone':'tipDesk');pane.append(tip);
 const made={};let file=null,png=null,turn=0;
 async function draw(){
  const id=pick.style+pick.size,mine=++turn;file=png=null;for(const b of apps.children)b.disabled=true;
  try{
   const f=await(made[id]=made[id]||asFile(pick.size,pick.style));
   if(mine!==turn||!pane.isConnected)return;
   file=f;asPng(f).then(b=>{if(mine===turn)png=b}).catch(()=>{});const img=$('shot'),old=img.src;img.src=URL.createObjectURL(f);if(old)URL.revokeObjectURL(old);img.className=pick.size===1920?'tall':'';for(const b of apps.children)b.disabled=false
  }catch{delete made[id];toast(tr('picFail'))}
 }
 async function send(name){
  if(!file)return;const f=file;
  if(name==='Save'){saveFile(f);modal.close();toast(tr('saved'));return}
  if(name==='Instagram'){modal.close();storyPng=png;instagram(f);return}
  if(name==='More'){try{await navigator.share({files:[f],title:''})}catch(e){if(e.name!=='AbortError'){saveFile(f);toast(tr('saved'))}}return}
  if(phone){
   // WhatsApp gets the personal link as the caption. X gets the public one. Facebook ignores captions.
   const text=name==='WhatsApp'?linkText():name==='X'?publicText()+' '+SITE:'',full=text?{files:[f],text}:{files:[f],title:''};
   const pack=navigator.canShare(full)?full:{files:[f],title:''};
   if(navigator.canShare(pack)){try{await navigator.share(pack);return}catch(e){if(e.name==='AbortError')return}}
  }
  if(name==='Facebook'){facebook();saveFile(f);modal.close();toast(tr('fbSaved'));return}
  const copied=png&&await copyPicture(png);
  if(name==='WhatsApp')openTab('https://web.whatsapp.com/send?text='+encodeURIComponent(linkText()));else postX();
  if(!copied)saveFile(f);modal.close();toast(copied?tr('pasted',{k:pasteKeys}):tr('savedAdd'))
 }
 showPanel();draw()
}
function load(){
 if(modal.open)modal.close();
 const link=location.hash.slice(1);if(link){let value=recipient(link);if(value){data=value;role='recipient';count(value.group==='1'?'/opened-group':'/opened',true);openStep('opening');return}toast(tr('badLink'))}count('/',true);openStep('who')}
modal.addEventListener('close',()=>{modal.className='';body.append(status);if(!body.classList.contains('locked'))return;body.classList.remove('locked');body.style.top='';window.scrollTo(0,heldAt);if(body.id!=='show')LIFE.start(body.id)});
window.onhashchange=load;load();
setInterval(()=>{if($('count')&&!pinned)$('count').textContent=countdown()},1000);
LIFE.stars();
