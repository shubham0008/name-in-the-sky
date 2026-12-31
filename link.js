// Short links without a server. The words are squeezed by a small model that has already read
// typical thank-you notes, so common phrases cost almost nothing.
// NEVER change PRIMER, RATE, DAY0 or the option order: links already sent depend on them. Add a new version instead.
const TINY=(()=>{
const PRIMER=`Mom
Shubham
You picked up every time I called. Thank you for that.
Dad
Priya
You showed up that day without me asking. I still think about it.
Maa
Rahul
You let me talk about the same thing for months and never got tired of me.
Papa
Neha
You made me laugh on days I didn’t want to get up.
Didi
Aman
We hardly meet now, but you still feel close. Thank you for staying.
Mummy
Sakshi
You asked if I had eaten, every single day. I noticed.
Bhai
Ankit
You worried about me quietly. I knew. Thank you.
Sam
Pooja
You let me do it my way, even when it scared you.
Meera
Rohit
Thank you for every lift, every meal and every “call when you reach”.
Nani
Kavya
Home is still wherever you are.
Coach
Arjun
You took the time to explain it when everyone was busy. Thank you.
Ravi
Anjali
You gave me the credit when you didn’t have to.
Sarah
Vikram
You told me the truth about my work, kindly. It helped.
Karthik
Divya
You covered for me that week and never brought it up.
Nisha
Sandeep
You trusted me with something big before I felt ready.
Riya
Kiran
You were the best part of every ordinary day.
Amit
Shreya
Thank you for being patient with me on my worst days.
Sneha
Manish
You remembered small things I forgot I told you.
Deepak
Ishita
I’d pick you again. Every year.
माँ
राहुल
आपने हर दिन पूछा कि खाना खाया या नहीं। शुक्रिया।
पापा
प्रिया
जब भी फ़ोन किया, आपने उठाया। याद रहेगा।
दीदी
अमन
मुश्किल दिनों में आप साथ थे। दिल से शुक्रिया।
भाई
नेहा
तुम्हारी वजह से ये साल अच्छा बीता।
दोस्त
रवि
दूर हो, पर अपने लगते हो। साथ बने रहना।
Thank you for always being there for me and for listening when I needed someone. You helped me through a hard time this year. I love you. I am so grateful to have you in my life. Happy New Year to you and your family. Thanks for the support, the advice, the long walks and the late night calls. You believed in me when no one else did. You waited with me. You taught me so much and made this year better. I will never forget what you did for my mother when she was in the hospital. Thank you so much, my friend. You are the best brother, sister, teacher and manager.
`;
const DAY0=Date.UTC(2026,11,1),RATE=.55,ORDER=6,ALPHA='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const enc=new TextEncoder(),SETS={city:4,pair:2,colour:3,letter:1};
const order={city:['home','mumbai','delhi','bengaluru','kolkata','hyderabad','jaipur','dubai','singapore','london','newyork','paris','berlin','rome','barcelona','istanbul','cairo','tokyo','sydney','toronto','sanfrancisco','rio','mexicocity','jakarta'],pair:['friends','family','couple'],colour:['auto','gold','coral','blue','green'],letter:['simple','classic'],extras:['cat','dog','hats','chai','uncle','ufo','auto','moon'],
 more:['boys','girls','gang','lads','ladies','love','parents','solo']}; // add new groups only at the end, up to 16
// Guesses the next bit from up to six letters before it. Only plain arithmetic, so every browser agrees.
function model(){
 const seen=new Map(),past=[];let keys=[],node=1;
 const start=()=>{keys=[''];let k='';for(let o=1;o<=ORDER&&o<=past.length;o++){k=String.fromCharCode(past[past.length-o]+1)+k;keys.push(k)}node=1};start();
 return {
  guess(){let p=.5;for(let o=0;o<keys.length;o++){const c=seen.get(o+keys[o]+'|'+node);if(c)p=(c[1]+RATE*p)/(c[0]+c[1]+RATE)}return Math.max(1,Math.min(65535,Math.floor(p*65536)))},
  learn(bit){for(let o=0;o<keys.length;o++){const k=o+keys[o]+'|'+node,c=seen.get(k);if(c){c[bit]++;if(c[bit^1]>1)c[bit^1]=(c[bit^1]+1)>>1}else seen.set(k,bit?[0,1]:[1,0])}node=node*2+bit;if(node>255){past.push(node-256);if(past.length>ORDER)past.shift();start()}}
 }
}
let ready=null;
function primed(){const m=model();for(const b of enc.encode(PRIMER))for(let i=7;i>=0;i--)m.learn(b>>i&1);return m}
const split=(lo,hi,p)=>lo+Math.floor((hi-lo)/65536)*p+Math.floor((hi-lo)%65536*p/65536);
function writer(){
 let lo=0,hi=4294967295;const out=[];
 const shift=()=>{while(Math.floor(lo/16777216)===Math.floor(hi/16777216)){out.push(Math.floor(hi/16777216));lo=lo%16777216*256;hi=hi%16777216*256+255}};
 return {bit(b,p=32768){const m=split(lo,hi,p);if(b)hi=m;else lo=m+1;shift()},
  end(){for(let k=1;k<=4;k++){const s=Math.pow(256,4-k),v=Math.ceil(lo/s)*s;if(v<=hi){for(let i=0;i<k;i++)out.push(Math.floor(v/Math.pow(256,3-i))%256);break}}while(out.length&&out[out.length-1]===0)out.pop();return out}}
}
function reader(bytes){
 let lo=0,hi=4294967295,at=0,x=0;const next=()=>at<bytes.length?bytes[at++]:(at++,0);for(let i=0;i<4;i++)x=x*256+next();
 return {bit(p=32768){const m=split(lo,hi,p),b=x<=m?1:0;if(b)hi=m;else lo=m+1;while(Math.floor(lo/16777216)===Math.floor(hi/16777216)){lo=lo%16777216*256;hi=hi%16777216*256+255;x=x%16777216*256+next()}return b},over:()=>at>bytes.length+5}
}
const check=bytes=>{let h=7;for(const b of bytes)h=(h*31+b)%1021;return h%256};
function pack(d){
 const text=enc.encode(d.to+'\n'+d.from+'\n'+d.message+'\0'),w=writer(),put=(v,n)=>{for(let i=n-1;i>=0;i--)w.bit(v>>i&1)};
 const day=Math.round((Date.parse(d.date)-DAY0)/864e5);if(!(day>=0&&day<512))return null;
 put(check(text),8);put(day,9);
 const plus=order.more.indexOf(d.pair),ids=Object.keys(SETS).map(k=>k==='pair'&&plus>=0?3:Math.max(0,order[k].indexOf(d[k]))),extra=order.extras.reduce((a,k,i)=>a|((d.extras||[]).includes(k)?1<<i:0),0),plain=!extra&&ids.every(i=>!i);
 w.bit(plain?1:0,52000);if(!plain){Object.keys(SETS).forEach((k,i)=>put(ids[i],SETS[k]));if(plus>=0)put(plus,4);w.bit(extra?1:0);if(extra)put(extra,8)}
 const m=primed();for(const b of text)for(let i=7;i>=0;i--){const v=b>>i&1;w.bit(v,m.guess());m.learn(v)}
 let n=1n;for(const b of w.end())n=n*256n+BigInt(b);let s='';while(n){s=ALPHA[Number(n%62n)]+s;n/=62n}return '2'+s
}
function unpack(s){
 let n=0n;for(const c of s.slice(1)){const i=ALPHA.indexOf(c);if(i<0)return null;n=n*62n+BigInt(i)}
 const bytes=[];while(n>1n){bytes.unshift(Number(n%256n));n/=256n}if(n!==1n)return null;
 const r=reader(bytes),get=k=>{let v=0;while(k--)v=v*2+r.bit();return v},sum=get(8),day=get(9),o={extras:[]};
 if(!r.bit(52000)){let far=false;for(const k in SETS){const v=get(SETS[k]);if(k==='pair'&&v===3)far=true;o[k]=order[k][v]}if(far)o.pair=order.more[get(4)];if(r.bit()){const x=get(8);o.extras=order.extras.filter((_,i)=>x>>i&1)}}
 const m=primed(),text=[];for(;;){let b=0;for(let i=0;i<8;i++){const v=r.bit(m.guess());m.learn(v);b=b*2+v}text.push(b);if(!b)break;if(text.length>4000||r.over())return null}
 if(check(text)!==sum)return null;
 const [to,from,message]=new TextDecoder().decode(new Uint8Array(text.slice(0,-1))).split('\n');
 return {to,from,message,date:new Date(DAY0+day*864e5).toISOString().slice(0,10),...o}
}
// Version 5 is version 3 with room for 64 cities, 32 languages and 1024 lines. It is used only when a link needs that room.
// Version 3: also carries the language, the group flag, and ready-made lines by number
const lines=typeof BOOK!=='undefined'?BOOK:require('./words.js').BOOK,TONGUES=['en','hi','bn','mr','te','ta','es','pt','fr','de','it','id','ar','ja']; // add only at the end
const close=w=>{let n=1n;for(const b of w.end())n=n*256n+BigInt(b);let s='';while(n){s=ALPHA[Number(n%62n)]+s;n/=62n}return s};
function pack3(d){
 const wide=order.city.indexOf(d.city)>10||TONGUES.indexOf(d.lang)>5||lines.findIndex(x=>x[2]===d.message)>255,[CB,LB,NB]=wide?[6,5,10]:[4,3,8];
 const day=Math.round((Date.parse(d.date)-DAY0)/864e5);if(!(day>=0&&day<512))return null;
 const line=lines.findIndex(x=>x[2]===d.message),text=enc.encode(d.to+'\n'+d.from+(line<0?'\n'+d.message:'')+'\0'),w=writer(),put=(v,n)=>{for(let i=n-1;i>=0;i--)w.bit(v>>i&1)},at=(a,v)=>Math.max(0,a.indexOf(v));
 const plus=order.more.indexOf(d.pair),pair=plus<0?at(order.pair,d.pair):3,cityNo=at(order.city,d.city),colour=at(order.colour,d.colour),lang=at(TONGUES,d.lang),group=d.group==='1'?1:0,extra=order.extras.reduce((a,x,i)=>a|((d.extras||[]).includes(x)?1<<i:0),0),plain=!(pair||cityNo||colour||lang||group||extra);
 put(check([...text,line+1]),8);put(day,9);w.bit(plain?1:0,45000);
 if(!plain){put(cityNo,CB);put(pair,2);if(pair===3)put(plus,4);put(colour,3);put(lang,LB);put(group,1);w.bit(extra?1:0);if(extra)put(extra,8)}
 w.bit(line<0?0:1);if(line>=0)put(line,NB);
 const m=primed();for(const b of text)for(let i=7;i>=0;i--){const v=b>>i&1;w.bit(v,m.guess());m.learn(v)}
 return (wide?'5':'3')+close(w)
}
function unpack3(s){
 const [CB,LB,NB]=s[0]==='5'?[6,5,10]:[4,3,8];
 let n=0n;for(const c of s.slice(1)){const i=ALPHA.indexOf(c);if(i<0)return null;n=n*62n+BigInt(i)}
 const bytes=[];while(n>1n){bytes.unshift(Number(n%256n));n/=256n}if(n!==1n)return null;
 const r=reader(bytes),get=k=>{let v=0;while(k--)v=v*2+r.bit();return v},sum=get(8),day=get(9),o={extras:[]};
 if(!r.bit(45000)){o.city=order.city[get(CB)];const p=get(2);o.pair=p===3?order.more[get(4)]:order.pair[p];o.colour=order.colour[get(3)];o.lang=TONGUES[get(LB)];o.group=String(get(1));if(r.bit()){const x=get(8);o.extras=order.extras.filter((_,i)=>x>>i&1)}}
 const line=r.bit()?get(NB):-1;if(line>=lines.length)return null;
 const m=primed(),text=[];for(;;){let b=0;for(let i=0;i<8;i++){const v=r.bit(m.guess());m.learn(v);b=b*2+v}text.push(b);if(!b)break;if(text.length>4000||r.over())return null}
 if(check([...text,line+1])!==sum)return null;
 const [to,from,message]=new TextDecoder().decode(new Uint8Array(text.slice(0,-1))).split('\n');
 return {to,from,message:line<0?message:lines[line][2],date:new Date(DAY0+day*864e5).toISOString().slice(0,10),...o}
}
return {pack:pack3,unpack:s=>s[0]==='3'||s[0]==='5'?unpack3(s):unpack(s),pack2:pack}
})();
if(typeof module!=='undefined')module.exports=TINY;
