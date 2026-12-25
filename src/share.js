// What leaves the game when a player shares a result: one picture and one caption. Nothing is uploaded; the phone's own share sheet or the clipboard takes it from here.
import {ROWS,FLAMES,PAGE,SAYS,SLIPS,AWARDS,WORDS} from './content.js';
import {HOLD} from './hold.js';
const W=k=>HOLD.has('word-'+k)?'':WORDS[k][1];
const TOLD={pink:SAYS.pink,endpoint:SAYS.end,'balloon-co2':SAYS.balloonDown,'balloon-h2':SAYS.balloonUp,snow:SAYS.snow,distil:SAYS.distil,magnet:SAYS.magnet,spit:SLIPS.acid}; // pages made by a tool, not by a reaction
// the frozen line behind a notebook page, with its warning
// row: the reaction that really made it, where the notebook knows; else the one the page's own recipe makes
const OWN={ammonia:'nh3-warm','orange-green':'cr-etoh','purple-gone':'mn-fe2',plating:'fe-cu',volcano:'c2'};
const tells=(id,row)=>ROWS.find(r=>r.id===row&&r.book===id&&r.t&&r.why&&!r.q&&!HOLD.has(r.id));
export function lineOf(id,row,bare){ const P=PAGE[id], r=tells(id,row)||tells(id,OWN[id])||ROWS.find(r=>r.book===id&&r.t&&r.why&&!r.q&&!HOLD.has(r.id))||FLAMES.find(f=>f.book===id)||TOLD[id]||{}; return {key:id,t:P.name,why:r.why||'',danger:care(r.danger,P.warn),eq:bare?'':r.eq||''}; } // bare: made with something its equation does not name
// a reaction's own warning and its page's: every sentence of both, each once
export const care=(a,b)=>{ const cut=t=>(t||'').match(/[^.!?]+[.!?]+/g)?.map(x=>x.trim())||[t].filter(Boolean); return [...new Set([...cut(a),...cut(b)])].join(' '); };
export const awardLine=id=>{const a=AWARDS.find(a=>a.id===id);return {key:'award-'+id,t:a.name,why:a.line,danger:'',won:1};};
const stop=s=>s&&(/[.!?]$/.test(s)?s:s+'.');
export const HOME='https://nivish-21.github.io/lab-game/';
export const link=s=>s?.key&&(PAGE[s.key]||s.won)?HOME+'p/'+s.key:HOME; // each page and award has its own small address, with its own preview picture
const say=(s,why,warn)=>[W(s.won?'shareWon':'shareFound'),`"${s.t}"`,W('shareIn'),stop(why),stop(warn),W('sharePlay')].filter(Boolean).join(' ');
export const caption=s=>say(s,s.why,s.danger)+' '+link(s);
// X counts 280, any link as 23, and most signs outside plain letters as two (docs.x.com, counting characters)
export const weigh=t=>[...t.normalize('NFC')].reduce((n,c)=>{const p=c.codePointAt(0);return n+(p<=4351||p>=8192&&p<=8205||p>=8208&&p<=8223||p>=8242&&p<=8247?1:2);},0);
export const first=t=>(t.match(/^.*?[.!?](?= |$)/)||[t])[0];
export function short(s){ const w=s.danger?W('shareWarn'):''; return [say(s,s.why,s.danger),say(s,s.why,w),say(s,first(s.why),w)].find(t=>weigh(t)+24<=280)||say(s,'',w); } // never a cut sentence, never a lost warning
// each platform's own post box, opened with the words in it. The player presses Post there; the game posts nothing.
export const POST={x:s=>'https://x.com/intent/tweet?text='+encodeURIComponent(short(s))+'&url='+encodeURIComponent(link(s)),threads:s=>'https://www.threads.com/intent/post?text='+encodeURIComponent(say(s,s.why,s.danger))+'&url='+encodeURIComponent(link(s))};

// ---- photographs of the bench, taken the moment a page is made and kept in this browser only
const recent=new Map(); let db=null;
const open=()=>db??=new Promise(res=>{ try{const q=indexedDB.open('do-not-mix',1);q.onupgradeneeded=()=>q.result.createObjectStore('photos');q.onsuccess=()=>res(q.result);q.onerror=()=>res(null);}catch{res(null);} }); // a private window keeps them until the page closes
export function keep(key,canvas){ canvas.toBlob(async b=>{ if(!b) return; recent.set(key,b); if(recent.size>12) recent.delete(recent.keys().next().value); if(!PAGE[key]&&!key.startsWith('award-')) return; const d=await open(); try{d?.transaction('photos','readwrite').objectStore('photos').put(b,key);}catch(e){console.info('photo not kept',e.name);} },'image/jpeg',.88); }
export async function photo(key){ if(recent.has(key)) return recent.get(key); const d=await open(); if(!d) return null; return new Promise(res=>{try{const q=d.transaction('photos').objectStore('photos').get(key);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null);}catch{res(null);}}); }

// ---- the picture: 1080 by 1350, whole in a feed, clear as a small square, and it sits well in a phone story
export const PW=1080, PH=1350;
export const lines=(g,text,w)=>{const out=[];let l='';for(const x of text.split(' ')){const t=l?l+' '+x:x;if(l&&g.measureText(t).width>w){out.push(l);l=x;}else l=t;}if(l)out.push(l);return out;};
export async function picture(s,bench){ const now=bench(s.key,true), b=now?null:await photo(s.key), img=now||(b?await createImageBitmap(b):bench(s.key)); const c=document.createElement('canvas');c.width=PW;c.height=PH; const g=c.getContext('2d'); g.drawImage(img,0,0,PW,PH);
  const X=44, pad=44, w=PW-2*X-2*pad; let z=98; do{g.font=`condensed 800 ${z}px Anek`;z-=2;}while(g.measureText(s.t).width>w&&z>66); const T=lines(g,s.t,w), th=z*.98; g.font='500 39px Anek'; const Y=lines(g,s.why,w); g.font='500 28px Anek'; const D=s.danger?lines(g,s.danger,w-48):[];
  const h=pad+T.length*th+(Y.length?16+Y.length*48:0)+(D.length?20+D.length*35:0)+30+64+34, top=PH-X-h; g.shadowColor='#0009';g.shadowBlur=50;g.shadowOffsetY=12;g.fillStyle='#f7f8f5';g.beginPath();g.roundRect(X,top,PW-2*X,h,10);g.fill();g.shadowColor='transparent'; g.save();g.clip();g.fillStyle=s.won?'#f3b61f':'#1f3b33';g.fillRect(X,top,PW,14);g.restore();
  let y=top+pad+6; g.textBaseline='top'; g.fillStyle='#15201d'; g.font=`condensed 800 ${z}px Anek`; for(const l of T){g.fillText(l,X+pad,y);y+=th;} if(Y.length){y+=16;g.font='500 39px Anek';g.fillStyle='#26332f';for(const l of Y){g.fillText(l,X+pad,y);y+=48;}}
  if(D.length){ y+=20; g.save();g.translate(X+pad+15,y+16);g.rotate(Math.PI/4);g.lineWidth=4;g.strokeStyle='#d62b1a';g.fillStyle='#fff';g.fillRect(-11,-11,22,22);g.strokeRect(-11,-11,22,22);g.restore();g.fillStyle='#15201d';g.font='800 22px Anek';g.textAlign='center';g.fillText('!',X+pad+15,y+5);g.textAlign='left'; g.font='500 28px Anek';g.fillStyle='#8f1a0e';for(const l of D){g.fillText(l,X+pad+48,y);y+=35;} }
  y=top+h-34-64+8; g.font='condensed 800 34px Anek'; const n='DO NOT MIX', nw=g.measureText(n).width+36; g.fillStyle='#d62b1a';g.fillRect(X+pad,y,nw,56);g.fillStyle='#fff';g.fillText(n,X+pad+18,y+14); g.font='500 28px Anek';g.fillStyle='#4a5a55';g.textAlign='right';g.fillText(HOME.replace(/^https:\/\/|\/$/g,''),PW-X-pad,y+18);
  return c; }

// Several sentences can be due in the same moment. One speaks: a lit fuse first, then the reaction whose page was just made, then the last that has more than a dull word to say. No warning is lost with the others.
export function speaks(rows,page){ let one=rows.find(r=>r.fuse)||null; if(!one) for(const r of rows) if(!one||!one.book&&(r.book||!r.dull)||page&&r.book===page) one=r; if(!one) return null; const danger=rows.reduce((d,r)=>r===one?d:care(d,r.danger),one.danger||''); return danger===(one.danger||'')?one:{...one,danger}; }
