// Everything that is not 3D: tray, captions, notebook, sheets, what is saved.
import {CHEMICALS,TOOLS,BOOK as ALL_BOOK,PAGE,RANKS,rankOf,AWARDS as ALL_AWARDS,DARES,MYSTERY,WORDS} from './content.js';
import * as snd from './sound.js';
import {HOLD} from './hold.js';
import {fresh,read} from './saved.js';
import {inPlay,SHARING} from './rooms.js';
import {caption,picture,photo,lineOf,awardLine,POST} from './share.js';
// the notebook shows and counts only the pages that reviewers have passed
const AWARDS=ALL_AWARDS.filter(a=>!HOLD.has('award-'+a.id));
const BOOK=ALL_BOOK.map(g=>({...g,e:g.e.filter(e=>!HOLD.has('page-'+e[0])&&inPlay(e[0]))})).filter(g=>g.e.length), BOOK_IDS=BOOK.flatMap(g=>g.e.map(e=>e[0]));
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEY='do-not-mix-1';
export const save=(()=>{ try{return read(localStorage.getItem(KEY));}catch{return fresh();} })();
save.clean=BOOK_IDS.filter(id=>save.pages[id]?.clean).length; // only pages this notebook has
export const store=()=>{ try{localStorage.setItem(KEY,JSON.stringify(save));}catch{/* private window: the game still plays, it just forgets */} };

// words that no reviewer has passed are not shown
export const word=k=>HOLD.has('word-'+k)?'':WORDS[k][1];
export const cap=(k,o={})=>note({t:word(k),why:WORDS[k][2]||'',...o});

// ---------- thumbnails
let T0={map:{},cols:1,rows:1,url:''};
export function setThumbs(t){T0=t;const st=document.createElement('style');st.textContent=`.th{background-image:url(${t.url});background-size:${t.cols*100}% ${t.rows*100}%}`;document.head.append(st);}
const pos=id=>{const [x,y]=T0.map[id]||T0.map.keep||[0,0];return `background-position:${T0.cols>1?x/(T0.cols-1)*100:0}% ${T0.rows>1?y/(T0.rows-1)*100:0}%`;};
export const th=id=>`<i class="th" style="${pos(id)}"></i>`;

// ---------- tray: one row of tools, the shelf names, one row of bottles
const SHELVES=[['liquid','Liquids'],['powder','Powders'],['metal','Metals'],['drops','Drops'],['cupboard',"Teacher's cupboard"]];
export const mine=[]; export let myst=null; let shelf='liquid', hints=new Set(), leadId=null;
export function setMyst(m){myst=m;shelf=m?'mine':'liquid';drawShelf();}
const OUT=TOOLS.filter(t=>!t.say||!HOLD.has('say-'+t.say)).sort((a,b)=>(b.id==='empty')-(a.id==='empty')); // a tool waits in the drawer until its lines have passed; the bin comes first
export function drawTools(on){ $('#tools').innerHTML=OUT.map(t=>`<button class="t${on.has(t.id)?' on':''}${hints.has(t.id)?' hint':''}" data-t="${t.id}">${th(t.id)}<span>${t.id==='empty'&&word('bin')||t.name}</span></button>`).join(''); }
export function markTools(on){ for(const b of $('#tools').children){b.classList.toggle('on',on.has(b.dataset.t));b.classList.toggle('hint',hints.has(b.dataset.t));} }
const groups=()=>[...(mine.length||myst?[['mine',word('yours')||'Yours',[...(myst?[myst]:[]),...mine]]]:[]),...SHELVES.map(([id,n])=>[id,n,CHEMICALS.filter(c=>c.shelf===id)])];
const longest=n=>{const w=n.split(' ');let m=n.length;for(let k=1;k<w.length;k++)m=Math.min(m,Math.max(w.slice(0,k).join(' ').length,w.slice(k).join(' ').length));return m;}; // the longer of its two lines
const formula=c=>c.f&&!['reagent','indicator','yours','alive','potato','protein','soapy','?'].includes(c.f)?c.f:'';
const pic=c=>`<span class="pic">${th(c.th||c.id)}${c.warn?'<i class="dia"></i>':''}</span>`;
export function drawShelf(keep){ const G=groups(); if(!G.some(g=>g[0]===shelf)) shelf='liquid'; const at=$('#shelf').scrollLeft;
  $('#tabs').innerHTML=G.map(([id,n,l])=>`<button role="tab" data-tab="${id}" aria-selected="${id===shelf}">${n}<i>${l.length}</i></button>`).join('')+(word('all')?`<button class="all" data-all aria-haspopup="dialog">${word('all')}</button>`:'');
  $('#shelf').innerHTML=G.find(g=>g[0]===shelf)[2].map(c=>{const n=c.short||c.name,f=formula(c);return `<button class="b${c.warn?' warn':''}${c.own?' mine':''}${hints.has(c.id)?' hint':''}${c.id===leadId?' lead':''}" data-b="${esc(c.id)}" aria-label="${esc(c.name)}">${pic(c)}<span class="tx"><b${longest(n)>15?' class="lg"':''}>${esc(n)}</b>${f?`<span class="nm">${esc(f)}</span>`:''}</span></button>`;}).join(''); fitRow(); $('#shelf').scrollLeft=keep===true?at:0; ends(); trayH(); }
// when the row goes on, the last bottle in view stands half cut, so that it shows
export function fitRow(){ const s=$('#shelf'), W=s.clientWidth-10-(getComputedStyle($('.go2')).width==='38px'&&innerWidth>=820&&innerHeight>480?38:0), n=s.children.length; let w=84; if(n*90-6>s.clientWidth-20){ let best=99; for(let k=2;k<30;k++){ const x=(W-6*k)/(k+.5); if(x>=74&&Math.abs(x-84)<best){best=Math.abs(x-84);w=x;} } } s.style.setProperty('--bw',w.toFixed(2)+'px'); ends(); }
function ends(){ const s=$('#shelf'), b=$('#shelfBox'); b.classList.toggle('back',s.scrollLeft>4); b.classList.toggle('more',s.scrollLeft+s.clientWidth<s.scrollWidth-4); }
$('#shelf').addEventListener('scroll',ends,{passive:true}); addEventListener('resize',fitRow);
$('#shelfBox').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;const s=$('#shelf');snd.S.click();s.scrollBy({left:+b.dataset.go*(s.clientWidth-130),behavior:'smooth'});});
export const trayH=()=>{const w=$('#wire'),t=w.hidden?$('#tray'):w,low=matchMedia('(max-height:480px) and (orientation:landscape)').matches,r=t.offsetHeight+(innerWidth>=820&&!low?14:0);document.documentElement.style.setProperty('--tray',r+'px');return r;};
$('#tabs').addEventListener('click',e=>{if(e.target.closest('[data-all]')){snd.S.click();return everyBottle();}const b=e.target.closest('[data-tab]');if(b){shelf=b.dataset.tab;drawShelf();snd.S.click();}});
const show1=b=>{const s=$('#shelf');s.scrollLeft+=b.getBoundingClientRect().left-s.getBoundingClientRect().left-60;}, shelfOf=id=>mine.some(c=>c.id===id)||myst?.id===id?'mine':CHEMICALS.find(c=>c.id===id)?.shelf;
export function hint(ids){hints=new Set(ids);const c=CHEMICALS.find(c=>ids.includes(c.id));if(c)shelf=c.shelf;drawShelf();const h=$('#shelf .hint');if(h)show1(h);for(const b of $('#tools').children)b.classList.toggle('hint',hints.has(b.dataset.t));const t=$('#tools .hint');if(t&&!c)$('#tools').scrollLeft=t.offsetLeft-60;}
export function unhint(id){if(!hints.delete(id))return;for(const b of document.querySelectorAll('.hint'))if((b.dataset.b||b.dataset.t)===id)b.classList.remove('hint');const left=[...hints];if(left.length){const c=CHEMICALS.find(c=>left.includes(c.id));if(c&&!CHEMICALS.some(x=>x.shelf===shelf&&hints.has(x.id)))hint(left);}}
// the next step, shown and never told: one bottle or tool glows
export function lead(id){ if(id===leadId) return; leadId=id; for(const b of document.querySelectorAll('.lead')) b.classList.remove('lead'); if(!id) return; const sh=shelfOf(id); if(sh){ if(sh!==shelf){shelf=sh;drawShelf();} const b=$(`#shelf [data-b="${CSS.escape(id)}"]`); if(b){b.classList.add('lead');const r=b.getBoundingClientRect(),s=$('#shelf').getBoundingClientRect();if(r.left<s.left||r.right>s.right)show1(b);} return; } const t=$(`#tools [data-t="${CSS.escape(id)}"]`); if(t){t.classList.add('lead');const s=$('#tools'),q=t.getBoundingClientRect(),r=s.getBoundingClientRect();if(q.right>r.right||q.left<r.left)s.scrollLeft+=q.left-r.left-90;} }
// every bottle on one calm sheet, found by name or formula
let take=()=>{}; export const onTake=f=>take=f; const plain=s=>s.toLowerCase().replace(/[₀-₉]/g,d=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(d)).replace(/[^a-z0-9]/g,'');
export function everyBottle(){ sheet(word('all'),`<div class="find"><input type="search" placeholder="${word('search')}" aria-label="${word('search')}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"></div><div class="every">${groups().map(([id,n,l])=>`<section><h2>${n}<i>${l.length}</i></h2><div class="set">${l.map(c=>`<button class="bt" data-take="${esc(c.id)}" data-k="${plain(c.name)} ${plain(c.f||'')}">${pic(c)}<span><b>${esc(c.short||c.name)}</b>${formula(c)?`<small>${esc(c.f)}</small>`:''}</span></button>`).join('')}</div></section>`).join('')}</div>`,
  e=>{const b=e.target.closest('[data-take]');if(!b)return;const id=b.dataset.take;closeSheet();shelf=shelfOf(id)||shelf;drawShelf();const t=$(`#shelf [data-b="${CSS.escape(id)}"]`);if(t)show1(t);take(id);});
  const i=inn.querySelector('.find input'); i.addEventListener('input',()=>{const q=plain(i.value);for(const s of inn.querySelectorAll('.every section')){let n=0;for(const b of s.querySelectorAll('.bt')){const on=!q||b.dataset.k.split(' ').some(k=>k.includes(q));b.hidden=!on;n+=on;}s.hidden=!n;}}); if(matchMedia('(pointer:fine)').matches) i.focus(); else document.activeElement?.blur?.(); }

// ---------- the DO NOT MIX card
let dareId=null;
// a visitor who came from a shared page finds that page's bottles lit and named in the red tile
export function goTo(id){ if(!BOOK_IDS.includes(id)) return; dare(id); hint(PAGE[id].mix); }
export const nextMix=()=>dareId?PAGE[dareId].mix:[];
let asked=null; export function dare(id){ if(id) asked=id; if(asked&&save.pages[asked]?.clean) asked=null; const next=asked||DARES.find(d=>BOOK_IDS.includes(d)&&!save.pages[d]?.clean)||BOOK_IDS.find(d=>!d.startsWith('w-')&&!save.pages[d]?.clean); dareId=next; const b=$('#dare'); if(!next){b.hidden=true;return;} const m=PAGE[next].mix.slice(0,2);
  b.innerHTML=`<em>DO NOT<br>MIX</em><span class="mx">${m.map((x,i)=>`<s>${i?'<u aria-hidden="true">✕</u> ':''}${esc(tag(x))}</s>`).join('')}</span>`; b.setAttribute('aria-label','Do not mix: '+PAGE[next].mix.map(nameOf).join(' and ')+'. Tap to find them.'); }
const tag=id=>{const c=CHEMICALS.find(c=>c.id===id);return !c?nameOf(id):c.name.replace(/ solution| \(.*|Concentrated |Dilute /g,'');};
const nameOf=id=>[...CHEMICALS,...TOOLS].find(c=>c.id===id)?.name||id;
$('#dare').addEventListener('click',()=>{if(dareId){snd.S.click();hint(PAGE[dareId].mix);if(!save.dared){save.dared=1;store();cap('dared',{p:3});}}});

// ---------- captions
let cur=null,q=[],tm=0;
export function note(n){ if(!n.t) return; // {t,why,eq,danger,bad,gold,stamp,p} p: how much it matters
  n.p??=2; const t=performance.now(); if(n.now){ if(cur&&!cur.bad&&cur.stamp&&t-cur.at<2500) q.push({...cur}); return show(n); } /* the answer to a tap never waits; a card it pushes aside comes back after it */ if(cur&&t-cur.at<(n.p>cur.p?500:n.p===cur.p?1000:3000)){ if(n.p>1||!q.length){q=q.filter(x=>x.p>=n.p).slice(-2);q.push(n);clearTimeout(tm);tm=setTimeout(pump,Math.max(200,(cur.p>2?3600:1900)-(t-cur.at)));} return; } show(n); }
function pump(){const n=q.shift();if(n)show(n);else hide();}
function show(n){ cur={...n,at:performance.now()}; const e=$('#note'); e.className='on'+(n.bad?' bad':n.gold?' gold':''); const s=n.stamp, sh=SHARING&&n.share&&word('share');
  e.innerHTML=`<h2><span>${esc(n.t)}</span>${s?`<b class="tag ${s.ok?'r'+s.rank:'luck'}">${s.ok&&s.label!=='Award'&&/^Page/.test(s.line)?'+1 ':''}${esc(s.label)}</b>`:''}</h2>${n.why?`<p>${esc(n.why)}</p>`:''}${n.eq&&!sh?`<p class="eq">${esc(n.eq)}</p>`:''}${n.danger?`<div class="dg"><i class="dia"></i><span>${esc(n.danger)}</span></div>`:''}${s&&!s.ok?`<div class="stamp luck"><span>${esc(s.line)}</span></div>`:''}${sh?`${n.eq?`<p class="eq">${esc(n.eq)}</p>`:''}<div class="ft">${shareBtn('card')}</div>`:''}`;
  document.body.classList.add('noted'); document.documentElement.style.setProperty('--noteh',e.offsetHeight+'px'); clearTimeout(tm); tm=setTimeout(pump,q.length?3000:5200+((n.why||'').length+(n.danger||'').length)*32); }
// WHAT THE PLAYER IS BEING SHOWN. The assistant reads this before he is pleased. card: a red care note. bad: a refusal, a mishap, a fire, a bad smell.
let soon=null; export const expect=n=>{ if(n.danger||n.bad) soon={till:performance.now()+900,danger:!!n.danger,bad:!!n.bad}; }; // a card that is on its way counts already
export function showing(){ const all=[cur&&$('#note').classList.contains('on')?cur:null,...q,soon&&performance.now()<soon.till?soon:null].filter(Boolean); return {card:!!$('#note.on .dg')||all.some(n=>n.danger),bad:!!$('#note.on.bad')||all.some(n=>n.bad)||smellBad&&$('#stink').classList.contains('on')||!!$('#ctl .fireh')}; }
// the fire is out: a red card that spoke of it ('Worse') is no longer true, and goes
export function overNow(){ q=q.filter(n=>!n.bad); if(cur?.bad) hide(); }
export function hide(){cur=null;$('#note').classList.remove('on');document.body.classList.remove('noted');}
$('#note').addEventListener('click',e=>{ const to=e.target.closest('[data-post]'); if(to){ if(cur?.share) post(to.dataset.post,cur.share); return; } if(e.target.closest('[data-share-one]')){ if(cur?.share){const s=cur.share;clearTimeout(tm);tm=setTimeout(pump,6000);shareOne(s);} return; } q=[];hide();});
// one tap: a picture of that moment and a caption made only of lines the reviewers passed
const SHARE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3.500M7.500 7.500 12 3l4.500 4.500"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
const shareBtn=key=>SHARING&&word('share')&&word('shareFound')&&word('shareIn')&&word('sharePlay')?`<button class="shr" data-share-one="${esc(key)}" >${SHARE}<span>${word('share')}</span></button>${['x','threads'].map(k=>word(k==='x'?'postX':'postThreads')).every(Boolean)?`<button class="shr" data-post="x" data-key="${esc(key)}">${word('postX')}</button><button class="shr" data-post="threads" data-key="${esc(key)}">${word('postThreads')}</button>`:''}`:'';
const post=(k,s)=>{ snd.S.click(); window.open(POST[k](s),'_blank','noopener'); }, ofKey=k=>k.startsWith('award-')?awardLine(k.slice(6)):lineOf(k);
let bench=null, sharing=false; export const setBench=f=>bench=f;
let tt=0; const toast=t=>{ if(!t) return; const e=$('#toast'); e.textContent=t; e.showPopover?.(); e.classList.add('on'); clearTimeout(tt); tt=setTimeout(()=>{e.classList.remove('on');setTimeout(()=>{try{e.hidePopover?.();}catch{/* already closed */}},300);},1900); };
export async function shareOne(s){ if(sharing) return; sharing=true; snd.S.click(); const text=caption(s), touch=matchMedia('(pointer:coarse)').matches&&!!navigator.canShare; const copy=touch?null:navigator.clipboard?.writeText(text).then(()=>1,()=>0); // asked for at once, while the tap still counts
  try{ const f=await picture(s,bench); if(touch&&navigator.canShare({files:[f]})){ try{await navigator.share({files:[f],text});return;}catch(e){if(e.name==='AbortError')return;console.warn(e);} }
    const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000); const ok=await(copy||navigator.clipboard.writeText(text).then(()=>1,()=>0)); ok?toast(word('copied')):cap('noCopy',{p:3}); }
  catch(e){console.warn(e);cap('noCopy',{p:3});} finally{sharing=false;} }
let st=0; let smellBad=false; export function stink(text,nice){ smellBad=!nice;const e=$('#stink');e.textContent=text[0].toUpperCase()+text.slice(1);e.classList.add('on');clearTimeout(st);st=setTimeout(()=>e.classList.remove('on'),4200);}

// ---------- finding a page
const WHY={crowd:e=>`Found by accident: more went in than it needs. The clean way takes ${e.need===1?'one thing':e.need+' things'}.`,much:()=>'Found by accident: too much of something. Start again with less.',messy:e=>({splash:'Found by accident: poured too fast.',boil:'Found by accident: too hot, too full.',bump:'Found by accident: too hot at the end.',shake:'Found by accident: shaken too hard.',over:'Found by accident: too full.',fire:'Found by accident: it caught fire on the way.',strong:'Found by accident: too much indicator.',muddy:'Found by accident: two indicators at once.'}[e.slip]||'Found by accident, after a mess.')+' Empty the glass and try it cleanly.'};
export function foundPage(e){ if(!PAGE[e.id]||HOLD.has('page-'+e.id)) return null; const P=PAGE[e.id], had=save.pages[e.id]||(save.pages[e.id]={seen:1}); let s;
  if(e.ok){ const was=top(), first=!had.clean, up=had.clean&&e.score>had.score; if(first){save.clean++;delete save.pages[e.id];save.pages[e.id]=had;setTimeout(()=>{const b=$('#bookBtn');b.classList.remove('up');void b.offsetWidth;b.classList.add('up');},700);} if(!e.id.startsWith('w-')) save.streak++; had.clean=1; had.score=Math.max(had.score||0,e.score); const rk=rankOf(e.score); if(first||up) s={ok:1,up:top()>was,rank:rk,label:RANKS[rk].name,line:first?'Page':'Made from scratch, so the rank goes up'}; }
  else if(!had.clean) s={ok:0,label:'Seen',line:WHY[e.why](e)};
  store(); badge(); if(e.ok) dare(); return s; }
export function newAwards(){ const got=AWARDS.filter(a=>!save.awards.includes(a.id)&&a.test(save,a)); if(got.length){save.awards.push(...got.map(a=>a.id));store();} return got; }
const top=()=>rankOf(Math.max(1,...BOOK_IDS.map(id=>save.pages[id]).filter(p=>p?.clean).map(p=>p.score||1)));
export function badge(){$('#count').textContent=`${save.clean}/${BOOK_IDS.length}`;$('#rank').textContent=word('notebook');$('#bookBtn').setAttribute('aria-label',`Lab notebook: ${save.clean} of ${BOOK_IDS.length} found`);}

// ---------- sheets
const dlg=$('#sheet'), inn=$('#sheetIn');
let openedAt=-1e9;
export function sheet(title,html,on){ inn.innerHTML=`<div class="sh"><h1>${title}</h1><button data-x aria-label="Close">×</button></div>${html}`; inn.scrollTop=0; if(!dlg.open){dlg.showModal();openedAt=performance.now();} inn.onclick=e=>{if(e.target.closest('[data-x]')){dlg.close();return;}on?.(e);}; }
// the tap that opened a sheet ends in a click of its own: it must not land on the sheet, or behind it and shut it again
dlg.addEventListener('click',e=>{if(performance.now()-openedAt<350&&e.detail){e.stopPropagation();e.preventDefault();}},true);
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
export const closeSheet=()=>dlg.close();
let onWire=()=>{}; export const wireRoom=f=>onWire=f;
const nameList=P=>P.mix.map(id=>CHEMICALS.find(c=>c.id===id)?.name||TOOLS.find(t=>t.id===id)?.name).filter(Boolean).join(', ');
const rankTag=s=>s?.clean?`<span class="rk r${rankOf(s.score)}">${RANKS[rankOf(s.score)].name}</span>`:s?'<span class="rk luck">Seen</span>':'';
const warnLine=t=>t?`<div class="dg"><i class="dia"></i><span>${esc(t)}</span></div>`:'';
let bookAt=0;
// what has been broken, once anything has
const wrecked=()=>{ const n=save.n, l=[['wBangs',n.bang],['wGlass',n.glass],['wBest',n.best?(+n.best.toFixed(1)):0],['wTiles',n.tiles],['wClock',n.clock],['wSwept',n.swept]].filter(([k,v])=>word(k)&&v); return word('wrecked')&&n.bang+n.glass?`<div class="grp wrecked"><h2>${word('wrecked')}</h2><div class="stats">${l.map(([k,v])=>`<div><b>${v}</b><span>${word(k)}</span></div>`).join('')}</div></div>`:''; };
export function book(version){ const tot=BOOK_IDS.length, aw=AWARDS.filter(a=>save.awards.includes(a.id)).length, inBook=new Set(BOOK_IDS), found=Object.keys(save.pages).filter(id=>inBook.has(id)).reverse(), left=BOOK.map(g=>({...g,e:g.e.filter(e=>!save.pages[e[0]])})).filter(g=>g.e.length), n=left.reduce((n,g)=>n+g.e.length,0);
  const done=id=>{const P=PAGE[id],s=save.pages[id],l=lineOf(id);return `<button class="pg" data-open="${id}"><span class="ths">${P.mix.slice(0,innerWidth<500?2:4).map(th).join('')}</span><span><b>${esc(P.name)}</b><small>${esc(nameList(P))}</small>${l.eq?`<small class="eq">${esc(l.eq)}</small>`:''}${s.clean?'':`<small class="how">${esc(word('seenHow'))}</small>`}</span>${rankTag(s)}</button>`;};
  sheet(`Lab notebook <span class="rk r${save.clean?top():0}">${RANKS[save.clean?top():0].name}</span>`,`<div class="stats"><div><b>${save.clean}/${tot}</b><span>clean pages</span></div><div><b>${save.streak}</b><span>in a row</span></div><div><b>${aw}/${AWARDS.length}</b><span>awards</span></div></div>
   <div class="grp done"><h2>${word('doneSoFar')}<span>${save.clean}</span></h2><p class="say">${word('countHow')}</p>${found.map(done).join('')}</div>
   ${wrecked()}${save.n.jar&&word('oneJar')?`<div class="grp"><h2>${word('jar')}</h2><p class="say">${word('oneJar')}. ${WORDS.oneJar[2]}</p></div>`:''}
   <div class="pad"><div class="row"><button class="big" data-share>Share my notebook</button><button class="big alt" data-about>About this lab</button></div></div>
   <div class="grp left"><h2>${word('stillToFind')}<span>${n}</span></h2>${n?`<p class="say">${word('tapLit')}</p>`:''}${left.map(g=>`<h3>${esc(g.g)}<span>${g.e.length}</span></h3>${g.e.map(([id])=>`<button class="pg no" data-pg="${id}"><span class="ths"><i class="qm">?</i></span><span><small>${esc(PAGE[id].hint)}</small></span></button>`).join('')}`).join('')}</div>
   <div class="grp"><h2>Awards<span>${aw}/${AWARDS.length}</span></h2><div class="aw">${AWARDS.map(a=>`<div class="${save.awards.includes(a.id)?'got':''}"><b>${esc(a.name)}</b><span>${esc(a.line)}</span>${save.awards.includes(a.id)?`<div class="ft">${shareBtn('award-'+a.id)}</div>`:''}</div>`).join('')}</div></div>`,
   e=>{if(sharing_(e))return;const o=e.target.closest('[data-open]');if(o){bookAt=inn.scrollTop;return page(o.dataset.open,version);}const p=e.target.closest('[data-pg]');if(p){const id=p.dataset.pg;closeSheet();if(id.startsWith('w-')){onWire();note({t:'Find this one here',why:PAGE[id].hint+'.',p:3});return;}find(id);}else if(e.target.closest('[data-share]'))shareBook();else if(e.target.closest('[data-about]'))about(version);}); }
function sharing_(e){ const to=e.target.closest('[data-post]');if(to){post(to.dataset.post,ofKey(to.dataset.key));return true;}const o=e.target.closest('[data-share-one]');if(o){shareOne(ofKey(o.dataset.shareOne));return true;}return false; }
const find=id=>{const P=PAGE[id],s=save.pages[id];hint(P.mix);note({t:s?P.name:word('lit'),why:(s?'':WORDS.lit[2]+' ')+P.hint+(/[?.!]$/.test(P.hint)?'':'.'),danger:P.warn,p:3});};
// one page of the notebook, to read again: the photograph taken when it was made, the line, the equation, the warning
function page(id,version){ const P=PAGE[id], s=save.pages[id], l=lineOf(id); sheet(`<button data-back aria-label="Back to the notebook">‹</button><span>${esc(P.name)}</span>`,`<div class="one"><img alt="" hidden><div class="pad">${rankTag(s)}${s.clean?'':`<p class="how">${esc(word('seenHow'))}</p>`}${l.why?`<p class="ln">${esc(l.why)}</p>`:''}${l.eq?`<p class="eq">${esc(l.eq)}</p>`:''}${warnLine(l.danger)}<div class="names">${P.mix.map(m=>`<button data-lit>${th(m)}${esc(nameOf(m))}</button>`).join('')}</div><div class="ft">${shareBtn(id)}</div></div></div>`,
   e=>{if(sharing_(e))return;if(e.target.closest('[data-back]')){book(version);inn.scrollTop=bookAt;}else if(e.target.closest('[data-lit]')){closeSheet();find(id);}}); const img=inn.querySelector('img'); photo(id).then(b=>{if(b&&img.isConnected){img.src=URL.createObjectURL(b);img.onload=()=>URL.revokeObjectURL(img.src);img.hidden=false;}}); }
export function about(v){ sheet('About this lab',`<div class="pad"><p><b>Every reaction here is real.</b> The game works out what is in each glass and looks it up in a fixed table. The same things done the same way always give the same result.</p><p><b>It is a game, not a method.</b> It never gives amounts, and it leaves out steps on purpose. Do not try any of it at home. In a real lab, what is in the teacher's cupboard is for a teacher only.</p><p>Time runs fast here. Crystals that take a night grow in seconds, and yeast works while you watch.</p><p>Reaction table version ${esc(v.version)}, checksum ${esc(v.sum)}. ${v.rows} rows, each one tested. Separate AI reviewers checked all ${v.lines} lines. No teacher has checked them yet.</p><p>Built with Claude, an AI model by Anthropic. Drawn with three.js. Lettering: Anek by Ek Type.</p><div class="row"><button class="big alt" data-wipe>Start a new notebook</button></div></div>`,e=>{const w=e.target.closest('[data-wipe]');if(!w)return;if(w.dataset.sure){Object.assign(save,fresh(),{seen:true,mute:save.mute});store();badge();dare();closeSheet();}else{w.dataset.sure=1;w.textContent='This clears every page. Tap again to do it';}}); }
const url=()=>location.origin+location.pathname;
function shareText(){ const sq=BOOK_IDS.map(id=>save.pages[id]?.clean?'🟩':save.pages[id]?'🟨':'⬜'); let g='';for(let i=0;i<sq.length;i+=12)g+=sq.slice(i,i+12).join('')+'\n';return `Do Not Mix: ${save.clean} of ${BOOK_IDS.length} in my lab notebook. Rank: ${RANKS[save.clean?top():0].name}.\n${g}${url()}`; }
export async function share(text){ try{ if(navigator.share&&matchMedia('(pointer:coarse)').matches){await navigator.share({text});return;} await navigator.clipboard.writeText(text); note({t:'Copied',why:'Paste it anywhere.',p:3}); closeSheet(); }catch(e){ if(e.name!=='AbortError'){console.warn(e);cap('noCopy',{p:3});closeSheet();} } }

// the picture to share: his bench as it stands, the rank, and one square for every page (no names, so it spoils nothing)
let snap=null; export const setSnap=f=>snap=f;
async function card(){ const c=document.createElement('canvas');c.width=c.height=1080;const g=c.getContext('2d'); g.fillStyle='#1f3b33';g.fillRect(0,0,1080,1080); const v=snap?.(); if(v){const w=v.width,h=v.height,s=Math.max(1080/w,640/h),sw=1080/s,sh=640/s;g.drawImage(v,(w-sw)/2,Math.max(0,Math.min(h-sh,h*(w<h?.27:.18))),sw,sh,0,0,1080,640);}
  g.fillStyle='#f7f8f5';g.fillRect(0,640,1080,440);g.fillStyle='#d62b1a';g.fillRect(0,640,1080,14); g.fillStyle='#15201d';g.textBaseline='alphabetic';g.font='800 92px Anek';g.fillText('DO NOT MIX',54,762); g.font='600 40px Anek';g.fillStyle='#4a5a55';g.fillText(`${save.clean} of ${BOOK_IDS.length} pages, made cleanly`,56,822); const r=RANKS[save.clean?top():0].name;g.font='700 46px Anek';const w=g.measureText(r).width;g.fillStyle='#f3b61f';g.fillRect(1026-w-44,692,w+44,74);g.fillStyle='#15201d';g.fillText(r,1026-w-22,746);
  const n=BOOK_IDS.length,cols=Math.ceil(n/4),z=Math.min(40,972/cols);BOOK_IDS.forEach((id,i)=>{const s=save.pages[id];g.fillStyle=s?.clean?'#1f8a55':s?'#f3b61f':'#d3dcd8';g.fillRect(54+(i%cols)*z,862+Math.floor(i/cols)*z,z-5,z-5);}); g.fillStyle='#4a5a55';g.font='500 30px Anek';g.fillText(url().replace(/^https?:\/\//,'').replace(/\/$/,''),54,1050); return new Promise(res=>c.toBlob(b=>res(new File([b],'do-not-mix.png',{type:'image/png'})),'image/png')); }
async function shareBook(){ const text=shareText(); try{ const f=await card(); if(navigator.canShare?.({files:[f]})&&matchMedia('(pointer:coarse)').matches){await navigator.share({text,files:[f]});return;} const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000); await navigator.clipboard.writeText(text); closeSheet(); note({t:'Picture saved, words copied',why:'Post them together.',p:3}); }catch(e){ if(e.name==='AbortError')return; console.warn(e); share(text); } }

// ---------- the mystery bottle: one a day, the same for everybody
export const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
export const pickFor=day=>{let h=2166136261;for(const c of 'dnm'+day){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0;}h^=h>>>13;h=Math.imul(h,1540483477)>>>0;h^=h>>>15;return MYSTERY[(h>>>0)%MYSTERY.length];};
// days in a row up to today (or yesterday, so that a run is not shown as lost before today is played)
export function run(){ const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`, d=new Date(); let n=0; if(!save.days[key(d)]) d.setDate(d.getDate()-1); while(save.days[key(d)]){n++;d.setDate(d.getDate()-1);} return n; }
export const chem=id=>CHEMICALS.find(c=>c.id===id);
export const total=BOOK_IDS.length;
export {nameOf,$,esc};
