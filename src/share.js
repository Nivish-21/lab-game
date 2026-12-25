// What leaves the game when a player shares a result: one picture and one caption. Nothing is uploaded; the phone's own share sheet or the clipboard takes it from here.
import {ROWS,FLAMES,PAGE,SAYS,SLIPS,AWARDS,WORDS} from './content.js';
import {HOLD} from './hold.js';
const W=k=>HOLD.has('word-'+k)?'':WORDS[k][1];
const TOLD={pink:SAYS.pink,endpoint:SAYS.end,'balloon-co2':SAYS.balloonDown,'balloon-h2':SAYS.balloonUp,snow:SAYS.snow,distil:SAYS.distil,magnet:SAYS.magnet,spit:SLIPS.acid}; // pages made by a tool, not by a reaction
// the frozen line behind a notebook page, with its warning
export function lineOf(id){ const P=PAGE[id], r=ROWS.find(r=>r.book===id&&r.t&&r.why&&!r.q&&!HOLD.has(r.id))||FLAMES.find(f=>f.book===id)||TOLD[id]||{}; return {key:id,t:P.name,why:r.why||'',danger:r.danger||P.warn||''}; }
export const awardLine=id=>{const a=AWARDS.find(a=>a.id===id);return {key:'award-'+id,t:a.name,why:a.line,danger:'',won:1};};
const stop=s=>s&&(/[.!?]$/.test(s)?s:s+'.');
export const link=()=>'https://nivish-21.github.io/lab-game/';
export const caption=s=>[W(s.won?'shareWon':'shareFound'),`"${s.t}"`,W('shareIn'),stop(s.why),stop(s.danger),W('sharePlay'),link()].filter(Boolean).join(' ');

// ---- photographs of the bench, taken the moment a page is made and kept in this browser only
const recent=new Map(); let db=null;
const open=()=>db??=new Promise(res=>{ try{const q=indexedDB.open('do-not-mix',1);q.onupgradeneeded=()=>q.result.createObjectStore('photos');q.onsuccess=()=>res(q.result);q.onerror=()=>res(null);}catch{res(null);} }); // a private window keeps them until the page closes
export function keep(key,canvas){ canvas.toBlob(async b=>{ if(!b) return; recent.set(key,b); if(recent.size>12) recent.delete(recent.keys().next().value); if(!PAGE[key]&&!key.startsWith('award-')) return; const d=await open(); try{d?.transaction('photos','readwrite').objectStore('photos').put(b,key);}catch(e){console.info('photo not kept',e.name);} },'image/jpeg',.88); }
async function photo(key){ if(recent.has(key)) return recent.get(key); const d=await open(); if(!d) return null; return new Promise(res=>{try{const q=d.transaction('photos').objectStore('photos').get(key);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null);}catch{res(null);}}); }

// ---- the picture: 1080 by 1350, whole in a feed, clear as a small square, and it sits well in a phone story
export const PW=1080, PH=1350;
const lines=(g,text,w)=>{const out=[];let l='';for(const x of text.split(' ')){const t=l?l+' '+x:x;if(l&&g.measureText(t).width>w){out.push(l);l=x;}else l=t;}if(l)out.push(l);return out;};
export async function picture(s,bench){ const b=await photo(s.key), img=b?await createImageBitmap(b):bench(); const c=document.createElement('canvas');c.width=PW;c.height=PH; const g=c.getContext('2d'); g.drawImage(img,0,0,PW,PH);
  const X=44, pad=44, w=PW-2*X-2*pad; let z=98; do{g.font=`condensed 800 ${z}px Anek`;z-=2;}while(g.measureText(s.t).width>w&&z>66); const T=lines(g,s.t,w), th=z*.98; g.font='500 39px Anek'; const Y=lines(g,s.why,w); g.font='500 28px Anek'; const D=s.danger?lines(g,s.danger,w-48):[];
  const h=pad+T.length*th+(Y.length?16+Y.length*48:0)+(D.length?20+D.length*35:0)+30+64+34, top=PH-X-h; g.shadowColor='#0009';g.shadowBlur=50;g.shadowOffsetY=12;g.fillStyle='#f7f8f5';g.beginPath();g.roundRect(X,top,PW-2*X,h,10);g.fill();g.shadowColor='transparent'; g.save();g.clip();g.fillStyle=s.won?'#f3b61f':'#1f3b33';g.fillRect(X,top,PW,14);g.restore();
  let y=top+pad+6; g.textBaseline='top'; g.fillStyle='#15201d'; g.font=`condensed 800 ${z}px Anek`; for(const l of T){g.fillText(l,X+pad,y);y+=th;} if(Y.length){y+=16;g.font='500 39px Anek';g.fillStyle='#26332f';for(const l of Y){g.fillText(l,X+pad,y);y+=48;}}
  if(D.length){ y+=20; g.save();g.translate(X+pad+15,y+16);g.rotate(Math.PI/4);g.lineWidth=4;g.strokeStyle='#d62b1a';g.fillStyle='#fff';g.fillRect(-11,-11,22,22);g.strokeRect(-11,-11,22,22);g.restore();g.fillStyle='#15201d';g.font='800 22px Anek';g.textAlign='center';g.fillText('!',X+pad+15,y+5);g.textAlign='left'; g.font='500 28px Anek';g.fillStyle='#8f1a0e';for(const l of D){g.fillText(l,X+pad+48,y);y+=35;} }
  y=top+h-34-64+8; g.font='condensed 800 34px Anek'; const n='DO NOT MIX', nw=g.measureText(n).width+36; g.fillStyle='#d62b1a';g.fillRect(X+pad,y,nw,56);g.fillStyle='#fff';g.fillText(n,X+pad+18,y+14); g.font='500 28px Anek';g.fillStyle='#4a5a55';g.textAlign='right';g.fillText(link().replace(/^https:\/\/|\/$/g,''),PW-X-pad,y+18);
  return new Promise(res=>c.toBlob(b=>res(new File([b],'do-not-mix-'+s.key+'.jpg',{type:'image/jpeg'})),'image/jpeg',.93)); }
